import type { ProjectStory } from "../story";

/* Fragmenty kodu skopiowane z repozytorium Gitros/DbMetaTool-x1 (stan z grudnia 2026). */

const commands = String.raw`
# nowa baza .fdb ze skryptów
DbMetaTool build-db --db-dir "C:\db\fb5" --scripts-dir "C:\scripts"

# skrypty z istniejącej bazy
DbMetaTool export-scripts --connection-string "..." --output-dir "C:\out"

# dołożenie do istniejącej bazy tego, czego w niej brakuje
DbMetaTool update-db --connection-string "..." --scripts-dir "C:\scripts"
`;

const testScripts = String.raw`
-- domains/D_NAME.sql
CREATE DOMAIN D_NAME AS VARCHAR(100) NOT NULL;

-- tables/ITEM.sql
CREATE TABLE ITEM (
    ITEM_ID     D_ID NOT NULL,
    CATEGORY_ID D_ID NOT NULL,
    NAME        D_NAME NOT NULL,
    DESCRIPTION D_DESCRIPTION,
    PRICE       DECIMAL(15, 2),
    CREATED_AT  D_CREATED_AT,
    IS_ACTIVE   D_IS_ACTIVE,
    CONSTRAINT PK_ITEM PRIMARY KEY (ITEM_ID)
);
`;

const loadScripts = String.raw`
/// Wczytuje wszystkie pliki .sql z katalogu skryptów
/// Sortuje pliki w sposób zapobiegający problemom z ograniczeniami zależności
internal List<string> LoadScriptFiles(string scriptsDirectory)
{
    // ...
    orderedFiles.AddRange(GetFilesIfExists(scriptsDirectory, "domains"));

    orderedFiles.AddRange(GetFilesIfExists(scriptsDirectory, "tables"));

    orderedFiles.AddRange(GetFilesIfExists(scriptsDirectory, "procedures"));

    // 4) jakiekolwiek inne pliki .sql w drzewie, które nie zostały jeszcze dodane
    var allFiles = Directory
        .GetFiles(scriptsDirectory, "*.sql", SearchOption.AllDirectories)
        .OrderBy(f => f, StringComparer.OrdinalIgnoreCase)
        .ToList();

    orderedFiles.AddRange(allFiles.Where(f => !orderedFiles.Contains(f)));
    // ...
    return orderedFiles;
}
`;

const proceduresQuery = String.raw`
SELECT
    TRIM(p.RDB$PROCEDURE_NAME) AS PROCEDURE_NAME,
    TRIM(p.RDB$PARAMETER_NAME) AS PARAMETER_NAME,
    p.RDB$PARAMETER_TYPE       AS PARAMETER_TYPE,     -- 0 = IN, 1 = OUT
    f.RDB$FIELD_TYPE           AS FIELD_TYPE,
    f.RDB$FIELD_SUB_TYPE       AS FIELD_SUB_TYPE,
    f.RDB$FIELD_LENGTH         AS FIELD_LENGTH,
    f.RDB$FIELD_PRECISION      AS FIELD_PRECISION,
    f.RDB$FIELD_SCALE          AS FIELD_SCALE,
    f.RDB$CHARACTER_LENGTH     AS FIELD_CHAR_LENGTH
FROM RDB$PROCEDURE_PARAMETERS p
JOIN RDB$FIELDS f
  ON f.RDB$FIELD_NAME = p.RDB$FIELD_SOURCE
ORDER BY p.RDB$PROCEDURE_NAME, p.RDB$PARAMETER_TYPE, p.RDB$PARAMETER_NUMBER
`;

const typeMapping = String.raw`
private static string MapFirebirdTypeToSql(
    int fieldType, short? subType, int? fieldLength,
    short? precision, short? scale, int? charLength)
{
    switch (fieldType)
    {
        case 7:
            return "SMALLINT";
        case 8:
            return "INTEGER";
        // ...
        case 37:
            {
                var len = charLength ?? fieldLength ?? 1;
                return $"VARCHAR({len})";
            }
        case 16:
            {
                var p = precision ?? 18;
                var s = scale.HasValue ? Math.Abs(scale.Value) : 0;

                if (subType is 1)
                    return $"NUMERIC({p},{s})";
                if (subType is 2)
                    return $"DECIMAL({p},{s})";

                return "BIGINT";
            }
        // ...
    }
}
`;

const exportProcedure = String.raw`
sb.AppendLine("SET TERM ^ ;");
sb.Append("CREATE OR ALTER PROCEDURE ");
sb.Append(proc.Name);
// ... parametry wejściowe i RETURNS (...)
sb.AppendLine("AS");
sb.AppendLine(body + " ^");
sb.AppendLine("SET TERM ; ^");

var filePath = Path.Combine(dir, $"{proc.Name}.sql");
_fileManager.SaveFile(filePath, sb.ToString());
`;

const updateLoop = String.raw`
var existingDomains = LoadExistingDomains(context);
var existingTables = LoadExistingTables(context);

foreach (var scriptFile in scripts)
{
    if (IsSourcedFromDomainsFolder(scriptFile))
    {
        var domainName = Path.GetFileNameWithoutExtension(scriptFile);
        if (existingDomains.Contains(domainName))
        {
            Console.WriteLine($"Skipping domain {domainName} (already exists).");
            continue;
        }
        // ...
    }

    if (IsSourcedFromTablesFolder(scriptFile))
    {
        var tableName = Path.GetFileNameWithoutExtension(scriptFile);
        if (existingTables.Contains(tableName))
        {
            Console.WriteLine($"Skipping table {tableName} (already exists).");
            continue;
        }
        // ...
    }

    ExecuteScriptFile(context, scriptFile);
}
`;

const idempotentTest = String.raw`
[Fact(DisplayName = "UpdateDatabase z tymi samymi skryptami jest idempotentny")]
public void UpdateDatabase_WithSameScripts_IsIdempotent()
{
    // ARRANGE
    var dbDir = Path.Combine(_testRootDir, "Db1");
    Directory.CreateDirectory(dbDir);

    Program.BuildDatabase(dbDir, _scriptsDir);
    // ...
    var proceduresBefore = GetUserProcedures(connectionString);

    // ACT
    Action act = () => Program.UpdateDatabase(connectionString, _scriptsDir);

    // ASSERT
    act.Should().NotThrow("UpdateDatabase z tym samym zestawem skryptów powinien być bezpieczny (idempotentny)");

    var proceduresAfter = GetUserProcedures(connectionString);

    foreach (var proc in proceduresBefore)
    {
        proceduresAfter.Should().Contain(proc);
    }
}
`;

export const dbMetaToolStory: ProjectStory = {
  headline: {
    pl: "Schemat bazy jako katalog plików SQL",
    en: "A database schema as a folder of SQL files",
  },
  lede: {
    pl: "Narzędzie konsolowe w .NET 8 dla Firebird 5.0. O kolejności wykonywania skryptów, czytaniu tabel systemowych i aktualizacji, którą można bezpiecznie uruchomić drugi raz.",
    en: "A .NET 8 console tool for Firebird 5.0. On the order of running scripts, reading system tables and an update that is safe to run twice.",
  },
  year: "2025",
  role: { pl: "Projekt indywidualny", en: "Solo project" },
  sections: [
    {
      id: "context",
      title: { pl: "Trzy komendy", en: "Three commands" },
      blocks: [
        {
          type: "p",
          text: {
            pl: "DbMetaTool przenosi schemat bazy Firebird 5.0 między bazą a katalogiem skryptów SQL. Potrafi zbudować nową bazę ze skryptów, wygenerować skrypty z istniejącej bazy i zaktualizować bazę na podstawie katalogu.",
            en: "DbMetaTool moves a Firebird 5.0 schema between a database and a folder of SQL scripts. It can build a new database from scripts, generate scripts from an existing database and update a database from a folder.",
          },
        },
        {
          type: "code",
          lang: "bash",
          file: "README.md",
          code: commands,
        },
        {
          type: "p",
          text: {
            pl: "Zakres wyznaczały wymagania zadania: domeny, tabele z kolumnami i procedury. Triggery, indeksy i constraints są celowo pominięte.",
            en: "The scope was set by the task requirements: domains, tables with columns and procedures. Triggers, indexes and constraints are deliberately left out.",
          },
        },
      ],
    },
    {
      id: "order",
      title: { pl: "Jeden obiekt, jeden plik", en: "One object, one file" },
      blocks: [
        {
          type: "p",
          text: {
            pl: "Skrypty leżą w trzech katalogach: `domains`, `tables` i `procedures`, po jednym pliku na obiekt. Taki układ łatwo trzymać w repozytorium, a zmiana jednej tabeli to zmiana jednego pliku.",
            en: "Scripts live in three folders: `domains`, `tables` and `procedures`, one file per object. This layout is easy to keep in a repository, and changing one table means changing one file.",
          },
        },
        {
          type: "p",
          text: {
            pl: "Kolejność ma znaczenie. Tabela korzysta z domen, a procedura z tabel, więc tabeli nie da się utworzyć przed domenami, których używa. Tak wyglądają skrypty testowe:",
            en: "Order matters. A table uses domains and a procedure uses tables, so a table cannot be created before the domains it relies on. This is what the test scripts look like:",
          },
        },
        {
          type: "code",
          lang: "sql",
          file: "DbMetaTool.Tests/TestScripts",
          code: testScripts,
        },
        {
          type: "p",
          text: {
            pl: "Dlatego narzędzie nie wykonuje plików w kolejności alfabetycznej z całego drzewa. Najpierw domeny, potem tabele, potem procedury, a na końcu wszystkie pozostałe pliki `.sql`. W obrębie katalogu kolejność jest alfabetyczna i niezależna od wielkości liter.",
            en: "That is why the tool does not run files in alphabetical order across the whole tree. Domains first, then tables, then procedures, and finally any other `.sql` files. Within a folder the order is alphabetical and case-insensitive.",
          },
        },
        {
          type: "code",
          lang: "csharp",
          file: "Application/Services/DatabaseManager.cs",
          code: loadScripts,
        },
      ],
    },
    {
      id: "export",
      title: { pl: "Eksport z tabel systemowych", en: "Export from system tables" },
      blocks: [
        {
          type: "p",
          text: {
            pl: "Firebird opisuje sam siebie w tabelach systemowych z prefiksem `RDB$`. Domeny są w `RDB$FIELDS`, tabele w `RDB$RELATIONS`, a procedury w `RDB$PROCEDURES`. Obiekty systemowe odsiewa warunek na `RDB$SYSTEM_FLAG`, a widoki to, że mają wypełnione `RDB$VIEW_BLR`.",
            en: "Firebird describes itself in system tables prefixed with `RDB$`. Domains are in `RDB$FIELDS`, tables in `RDB$RELATIONS` and procedures in `RDB$PROCEDURES`. A condition on `RDB$SYSTEM_FLAG` filters out system objects, and views are recognised by a filled-in `RDB$VIEW_BLR`.",
          },
        },
        {
          type: "p",
          text: {
            pl: "Parametry wszystkich procedur są pobierane jednym zapytaniem i dzielone na wejściowe i wyjściowe, zamiast osobnego zapytania dla każdej procedury.",
            en: "Parameters of all procedures are loaded in one query and split into inputs and outputs, instead of a separate query per procedure.",
          },
        },
        {
          type: "code",
          lang: "sql",
          file: "Application/Services/DatabaseMetadataReader.cs",
          code: proceduresQuery,
        },
        {
          type: "p",
          text: {
            pl: "Tabele systemowe nie zwracają typu jako tekstu, tylko jako kod liczbowy z podtypem, długością, precyzją i skalą. Z tych liczb trzeba z powrotem złożyć zapis SQL. Ten sam kod 16 oznacza `BIGINT`, `NUMERIC` albo `DECIMAL`, zależnie od podtypu.",
            en: "System tables do not return a type as text, but as a numeric code with a subtype, length, precision and scale. The SQL type has to be rebuilt from those numbers. The same code 16 means `BIGINT`, `NUMERIC` or `DECIMAL`, depending on the subtype.",
          },
        },
        {
          type: "code",
          lang: "csharp",
          file: "Application/Services/DatabaseMetadataReader.cs",
          code: typeMapping,
        },
        {
          type: "p",
          text: {
            pl: "Procedury zapisują się jako `CREATE OR ALTER`, a ich ciało otacza `SET TERM`, bo w środku procedury średniki kończą instrukcje i nie mogą kończyć całego skryptu.",
            en: "Procedures are written as `CREATE OR ALTER`, wrapped in `SET TERM`, because semicolons inside a procedure end its statements and must not end the whole script.",
          },
        },
        {
          type: "code",
          lang: "csharp",
          file: "Application/Services/ScriptExporter.cs",
          code: exportProcedure,
        },
      ],
    },
    {
      id: "update",
      title: { pl: "Aktualizacja, którą można puścić drugi raz", en: "An update you can run twice" },
      blocks: [
        {
          type: "p",
          text: {
            pl: "`update-db` działa ostrożnie. Najpierw odczytuje, jakie domeny i tabele już są w bazie. Istniejące pomija, nowe tworzy, a procedury zawsze wykonuje, bo `CREATE OR ALTER` tworzy brakującą procedurę albo podmienia istniejącą.",
            en: "`update-db` is careful. It first reads which domains and tables already exist in the database. It skips existing ones, creates new ones, and always runs procedures, because `CREATE OR ALTER` creates a missing procedure or replaces an existing one.",
          },
        },
        {
          type: "code",
          lang: "csharp",
          file: "Application/Services/DatabaseManager.cs",
          code: updateLoop,
        },
        {
          type: "quote",
          text: {
            pl: "Narzędzie dokłada to, czego brakuje, i niczego nie usuwa.",
            en: "The tool adds what is missing and removes nothing.",
          },
        },
        {
          type: "p",
          text: {
            pl: "Dzięki temu ten sam katalog skryptów można uruchomić na bazie wiele razy. Ceną jest to, że zmiana kolumn w istniejącej tabeli nie przejdzie: to wymagałoby migracji z `ALTER TABLE`, której narzędzie nie generuje.",
            en: "Thanks to this, the same folder of scripts can be run against a database many times. The price is that changing columns in an existing table will not go through: that would need an `ALTER TABLE` migration, which the tool does not generate.",
          },
        },
      ],
    },
    {
      id: "tests",
      title: { pl: "Testy na prawdziwym Firebirdzie", en: "Tests on a real Firebird" },
      blocks: [
        {
          type: "p",
          text: {
            pl: "Testy integracyjne łączą się z lokalnym serwerem Firebird. Każdy test tworzy własny katalog tymczasowy i własny plik `.fdb`, więc testy nie wpływają na siebie nawzajem. Sprawdzają budowanie bazy ze skryptów, eksport, dodawanie nowych procedur i to, że drugie uruchomienie aktualizacji niczego nie psuje.",
            en: "The integration tests connect to a local Firebird server. Each test creates its own temporary folder and its own `.fdb` file, so tests do not affect each other. They check building a database from scripts, exporting, adding new procedures and that running the update a second time breaks nothing.",
          },
        },
        {
          type: "code",
          lang: "csharp",
          file: "DbMetaTool.Tests/UpdateDatabaseTests.cs",
          code: idempotentTest,
        },
      ],
    },
    {
      id: "summary",
      title: { pl: "W skrócie", en: "In short" },
      blocks: [
        {
          type: "list",
          items: {
            pl: [
              "Trzy komendy CLI: `build-db`, `export-scripts` i `update-db`",
              "Jeden obiekt w jednym pliku, wykonywanie w kolejności zależności",
              "Metadane czytane z tabel systemowych `RDB$` i składane z powrotem w SQL",
              "Aktualizacja, którą można bezpiecznie uruchomić wiele razy",
              "Testy integracyjne na tymczasowych plikach `.fdb`",
            ],
            en: [
              "Three CLI commands: `build-db`, `export-scripts` and `update-db`",
              "One object per file, run in dependency order",
              "Metadata read from the `RDB$` system tables and rebuilt as SQL",
              "An update that is safe to run many times",
              "Integration tests on temporary `.fdb` files",
            ],
          },
        },
        {
          type: "p",
          text: {
            pl: "W README są też pomysły na dalszy rozwój: obsługa triggerów i indeksów, generowanie migracji `ALTER TABLE`, porównywanie schematów i wycofywanie zmian przy błędzie. Kod jest w [repozytorium na GitHubie](https://github.com/Gitros/DbMetaTool-x1).",
            en: "The README also lists ideas for further work: triggers and indexes, generating `ALTER TABLE` migrations, schema diffs and rolling back on errors. The code is in the [GitHub repository](https://github.com/Gitros/DbMetaTool-x1).",
          },
        },
      ],
    },
  ],
};
