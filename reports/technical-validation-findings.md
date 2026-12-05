# Technical Validation Findings Report (Read-Only Audit)

**Scope:** All 37 section pages (`sections/section-01.html` – `sections/section-37.html`)  
**Policy:** **100% Non-Destructive Preservation.** Per project requirements, zero stored `<pre><code>` snippets, prose examples, identifiers, comments, or typos were edited. Every potential compile-time issue, illustrative fragment, or typo observed during the technical audit is documented here for awareness.

## Summary Counts

| Metric | Count |
|---|---:|
| Total `<pre><code>` blocks audited | 506 |
| C# code blocks (`language-csharp`) | 491 |
| Output / XML / JSON / non-C# blocks | 15 |
| Brace balance mismatches (`{` vs `}`) in stored C# blocks | 0 |
| Parenthesis balance mismatches (`(` vs `)`) in stored C# blocks | 1 |
| Illustrative partial fragments (`// ...` or ellipsis) | 31 |
| Intentional compiler-error / invalid-code demonstrations | 25 |
| Members/methods shown without enclosing type wrapper | 68 |
| Multi-line typed blocks omitting explicit `using` directives | 21 |
| Legacy / obsolete .NET API references | 2 |
| Specific code/prose syntax & literal typos observed | 2 |

## 1. Specific Syntax & Literal Typos Observed (Preserved Verbatim)

Exact typos or syntax defects noticed in original source material and left untouched per non-destructive rule.

| Location | Section | Observation |
| --- | --- | --- |
| Sec 31 B#21 | Section 31: Threading &amp; Synchronization Primitives | String literal contains missing space: `"alreadyrunning"` (preserved verbatim per non-destructive rule). |
| Sec 31 B#22 | Section 31: Threading &amp; Synchronization Primitives | Original block contains lambda body `});` followed by explanatory prose lines inside the stored `<pre><code>` block (preserved verbatim per non-destructive rule). |

## 2. Brace Balance Check (`{` vs `}`)

Blocks where opening `{` and closing `}` counts differ outside strings/comments (commonly single-line fragment examples or unclosed excerpts).

_None detected across all 37 sections._

## 3. Parenthesis Balance Check (`(` vs `)`)

Blocks where `(` and `)` counts differ outside strings/comments.

| Block | Section | ( Count | ) Count | First Line |
| --- | --- | --- | --- | --- |
| Sec 31 B#22 | Section 31: Threading &amp; Synchronization Primitives | 2 | 3 | { |

## 4. Intentional Compiler-Error & Negative Examples

Educational snippets intentionally demonstrating invalid C# code or compiler errors (e.g., `CS9035`, `// Error:`). Should NOT be compiled as valid standalone programs.

| Block | Section | Marker Line |
| --- | --- | --- |
| Sec 04 B#3 | Section 04: OOP Basics (Classes &amp; Objects) | // myFirstCar._currentSpeed = 100; // ERROR! '_currentSpeed' is inaccessible. |
| Sec 06 B#19 | Section 06: Methods &amp; Parameters | // modelMatrix.SomeField = newValue; // ERROR! Cannot modify 'in' parameter. |
| Sec 06 B#24 | Section 06: Methods &amp; Parameters | // return $"Result: {val} (from {a} and {b})"; // ERROR! Cannot access a or b. |
| Sec 08 B#1 | Section 08: Constructors (Basics &amp; Chaining) | // Car anotherCar = new Car(); // ERROR! No constructor takes 0 arguments. |
| Sec 09 B#3 | Section 09: Properties &amp; Indexers | // ERROR! Property or indexer 'Person.FullName' cannot be assigned to -- it is read only. |
| Sec 09 B#4 | Section 09: Properties &amp; Indexers | // ERROR! 'PasswordManager.Password' lacks the get accessor. |
| Sec 09 B#9 | Section 09: Properties &amp; Indexers | // ERROR! 'Product.Id' cannot be used in this context because the set accessor is inaccess |
| Sec 11 B#7 | Section 11: Abstract Classes &amp; Interfaces | // report.Log("My message"); // ERROR! |
| Sec 14 B#6 | Section 14: Structures (Structs) &amp; Value Semantics | // ERROR! Cannot assign to 'R' because it is a readonly field. |
| Sec 16 B#2 | Section 16: Generics (Classes, Methods, Constraints) | // employeeRepo.Add(new Product()); // ERROR! Compiler enforces type safety. |
| Sec 16 B#6 | Section 16: Generics (Classes, Methods, Constraints) | // var intGenerator = new ReportGenerator<int>(); // ERROR! |
| Sec 18 B#7 | Section 18: Extension Methods &amp; Pattern Matching | // MyLinkedList<int>.Node myNode = new MyLinkedList<int>.Node(3); // ERROR! Inaccessible. |
| Sec 21 B#5 | Section 21: Arrays (1D, Multi-Dimensional, Jagged) | // number = 0; // ERROR! Cannot assign to 'number' (foreach iteration variable). |
| Sec 22 B#30 | Section 22: Collections (Lists, Dictionaries, Sets, Queues) | // List<object> objectList = new List<string>(); // COMPILE ERROR! |
| Sec 23 B#4 | Section 23: Anonymous Types | // product.Name = "Desktop"; // ERROR! |
| Sec 30 B#27 | Section 30: C# 9 &amp; C# 10 Features (.NET 5 &amp; 6) | // p1.X = 30; // ERROR! Property or indexer 'Point.X' cannot be assigned to -- it is read  |
| Sec 30 B#28 | Section 30: C# 9 &amp; C# 10 Features (.NET 5 &amp; 6) | // observation.TemperatureCelsius = 26.0; // ERROR! Init-only property |
| Sec 30 B#32 | Section 30: C# 9 &amp; C# 10 Features (.NET 5 &amp; 6) | // person1.FirstName = "Jane"; // ERROR! Init-only property. |
| Sec 30 B#34 | Section 30: C# 9 &amp; C# 10 Features (.NET 5 &amp; 6) | // post.Tags = new List<string>(); // ERROR! |
| Sec 32 B#19 | Section 32: Tasks &amp; Task Parallel Library (TPL) | throw new InvalidOperationException("First error!"); |
| Sec 34 B#24 | Section 34: C# 11 New Features (.NET 7) | // Compile-time Error: CS9035 - 'User.Email' and 'User.RegistrationDate' are required. |
| Sec 34 B#25 | Section 34: C# 11 New Features (.NET 7) | // Compile-time Error: CS9035 - 'Point.Y' is required. |
| Sec 34 B#26 | Section 34: C# 11 New Features (.NET 7) | // Compile-time Error: CS9035 - 'Circle.Radius' is required. |
| Sec 34 B#28 | Section 34: C# 11 New Features (.NET 7) | // Compile-time Error: CS9035 - 'Person.FirstName' is required. |
| Sec 35 B#16 | Section 35: C# 12 New Features (.NET 8) | // using PersonInfo = (string Name, int Age, bool IsStudent); // Compile error! |

## 5. Legacy / Obsolete .NET APIs in Lesson Examples

Snippets referencing APIs marked obsolete or insecure in modern .NET (preserved faithfully as historical/conceptual lesson content).

| Block | Section | Modern .NET Note | First Line |
| --- | --- | --- | --- |
| Sec 15 B#5 | Section 15: System.Object &amp; Core Method Overrides | Non-generic collection ArrayList is legacy; List<T> is preferred in modern C#. | // 1. 'i' is a value type, living on the stack. |
| Sec 22 B#16 | Section 22: Collections (Lists, Dictionaries, Sets, Queues) | Non-generic collection ArrayList is legacy; List<T> is preferred in modern C#. | ArrayList mixedList = new ArrayList(); |

## 6. Illustrative Partial Fragments (`// ...`)

Snippets containing ellipsis comments (`// ...`) representing omitted implementation details rather than self-contained compilable files.

| Block | Section | First Line |
| --- | --- | --- |
| Sec 02 B#8 | Section 02: C# Language Basics &amp; Syntax | string command = ""; |
| Sec 06 B#14 | Section 06: Methods &amp; Parameters | public class UserService |
| Sec 06 B#19 | Section 06: Methods &amp; Parameters | // Imagine this struct has 16 double fields, making it large. |
| Sec 10 B#1 | Section 10: Inheritance, Hiding &amp; Overriding | public class BaseClass |
| Sec 10 B#9 | Section 10: Inheritance, Hiding &amp; Overriding | // The 'sealed' keyword prevents inheritance. |
| Sec 11 B#6 | Section 11: Abstract Classes &amp; Interfaces | // 1. The base contract: anything readable. |
| Sec 13 B#3 | Section 13: Partial Classes, Static Classes &amp; Enums | public partial class MyComponent |
| Sec 13 B#7 | Section 13: Partial Classes, Static Classes &amp; Enums | public enum Month { January = 1, February = 2, /* ... */ } |
| Sec 13 B#9 | Section 13: Partial Classes, Static Classes &amp; Enums | public enum ShippingStatus |
| Sec 15 B#3 | Section 15: System.Object &amp; Core Method Overrides | public class Point // Continuing from above |
| Sec 16 B#5 | Section 16: Generics (Classes, Methods, Constraints) | public class MyClass<T> where T : ... |
| Sec 16 B#6 | Section 16: Generics (Classes, Methods, Constraints) | // 1. Define the contract (the interface). |
| Sec 21 B#1 | Section 21: Arrays (1D, Multi-Dimensional, Jagged) | scores[0] = 88; |
| Sec 26 B#9 | Section 26: String Manipulation, DateTime &amp; Math | public void ProcessUsername(string username) |
| Sec 28 B#10 | Section 28: Exception Handling &amp; Defensive Programming | try |
| Sec 28 B#11 | Section 28: Exception Handling &amp; Defensive Programming | public string GetMonthName(int month) |
| Sec 28 B#12 | Section 28: Exception Handling &amp; Defensive Programming | public void SetUsername(string username) |
| Sec 28 B#16 | Section 28: Exception Handling &amp; Defensive Programming | try |
| Sec 28 B#18 | Section 28: Exception Handling &amp; Defensive Programming | try |
| Sec 29 B#10 | Section 29: Advanced Exception Patterns &amp; Diagnostics | try |
| Sec 29 B#11 | Section 29: Advanced Exception Patterns &amp; Diagnostics | public string GetMonthName(int month) |
| Sec 29 B#12 | Section 29: Advanced Exception Patterns &amp; Diagnostics | public void SetUsername(string username) |
| Sec 29 B#16 | Section 29: Advanced Exception Patterns &amp; Diagnostics | try |
| Sec 29 B#18 | Section 29: Advanced Exception Patterns &amp; Diagnostics | try |
| Sec 30 B#28 | Section 30: C# 9 &amp; C# 10 Features (.NET 5 &amp; 6) | public class WeatherObservation |
| Sec 31 B#4 | Section 31: Threading &amp; Synchronization Primitives | class Program |
| Sec 31 B#10 | Section 31: Threading &amp; Synchronization Primitives | class Program |
| Sec 31 B#13 | Section 31: Threading &amp; Synchronization Primitives | class Program |
| Sec 31 B#21 | Section 31: Threading &amp; Synchronization Primitives | { |
| Sec 34 B#20 | Section 34: C# 11 New Features (.NET 7) | file class MyFileLocalClass { /* ... */ } |
| Sec 35 B#15 | Section 35: C# 12 New Features (.NET 8) | // Define a custom delegate type |

## 7. Snippets Omitting Enclosing Class Wrapper

Examples showing `Main(...)` or access-modified class members directly for brevity without wrapping them inside a `class` or `struct` declaration.

| Block | Section | Reason | First Line |
| --- | --- | --- | --- |
| Sec 04 B#2 | Section 04: OOP Basics (Classes &amp; Objects) | Defines static Main(...) without enclosing class | // The Main method where our program runs |
| Sec 05 B#2 | Section 05: Fields &amp; Access Modifiers | Defines access-modified member outside enclosing type | public static void Main(string[] args) |
| Sec 05 B#6 | Section 05: Fields &amp; Access Modifiers | Defines access-modified member outside enclosing type | public decimal CalculateSalesTax(decimal amount) |
| Sec 06 B#3 | Section 06: Methods &amp; Parameters | Defines access-modified member outside enclosing type | public int Add(int a, int b) // a and b are PARAMETERS |
| Sec 06 B#17 | Section 06: Methods &amp; Parameters | Defines access-modified member outside enclosing type | // Our own custom implementation to demonstrate the pattern. |
| Sec 06 B#22 | Section 06: Methods &amp; Parameters | Defines access-modified member outside enclosing type | public void LogEntries(string source, params string[] entries) |
| Sec 06 B#23 | Section 06: Methods &amp; Parameters | Defines access-modified member outside enclosing type | public decimal CalculateFinalPrice(decimal initialPrice, string userDiscountCode |
| Sec 06 B#24 | Section 06: Methods &amp; Parameters | Defines access-modified member outside enclosing type | public int AddAndFormat(int a, int b) |
| Sec 06 B#25 | Section 06: Methods &amp; Parameters | Defines access-modified member outside enclosing type | public long Factorial(int n) |
| Sec 06 B#26 | Section 06: Methods &amp; Parameters | Defines access-modified member outside enclosing type | public int Fibonacci(int n) |
| Sec 09 B#5 | Section 09: Properties &amp; Indexers | Defines access-modified member outside enclosing type | public string Name { get; set; } |
| Sec 09 B#6 | Section 09: Properties &amp; Indexers | Defines access-modified member outside enclosing type | private string _name_backingField; // Hidden, compiler-generated backing field |
| Sec 09 B#8 | Section 09: Properties &amp; Indexers | Defines access-modified member outside enclosing type | public int Id { get; private set; } |
| Sec 19 B#5 | Section 19: Garbage Collection, Destructors &amp; IDisposable | Defines access-modified member outside enclosing type | public void DoLogging() |
| Sec 20 B#16 | Section 20: Delegates, Multicast &amp; Events | Defines access-modified member outside enclosing type | // Our list of data |
| Sec 20 B#20 | Section 20: Delegates, Multicast &amp; Events | Defines access-modified member outside enclosing type | // --- Traditional switch statement --- |
| Sec 22 B#24 | Section 22: Collections (Lists, Dictionaries, Sets, Queues) | Defines access-modified member outside enclosing type | // This method is an iterator. It returns an IEnumerable<int>. |
| Sec 23 B#2 | Section 23: Anonymous Types | Defines access-modified member outside enclosing type | internal class <>f__AnonymousType0 |
| Sec 26 B#9 | Section 26: String Manipulation, DateTime &amp; Math | Defines access-modified member outside enclosing type | public void ProcessUsername(string username) |
| Sec 26 B#20 | Section 26: String Manipulation, DateTime &amp; Math | Defines access-modified member outside enclosing type | public int CountCharacter(string input, char charToFind) |
| Sec 26 B#21 | Section 26: String Manipulation, DateTime &amp; Math | Defines access-modified member outside enclosing type | public void CountVowelsAndConsonants(string input, out int |
| Sec 26 B#22 | Section 26: String Manipulation, DateTime &amp; Math | Defines access-modified member outside enclosing type | public string ExtractDigits(string input) |
| Sec 26 B#23 | Section 26: String Manipulation, DateTime &amp; Math | Defines access-modified member outside enclosing type | public string ReverseString(string input) |
| Sec 26 B#24 | Section 26: String Manipulation, DateTime &amp; Math | Defines access-modified member outside enclosing type | public bool IsPalindrome(string input) |
| Sec 26 B#25 | Section 26: String Manipulation, DateTime &amp; Math | Defines access-modified member outside enclosing type | public bool AreAnagrams(string s1, string s2) |
| Sec 26 B#26 | Section 26: String Manipulation, DateTime &amp; Math | Defines access-modified member outside enclosing type | public char FindMostFrequentCharacter(string input) |
| Sec 26 B#27 | Section 26: String Manipulation, DateTime &amp; Math | Defines access-modified member outside enclosing type | public string RemoveDuplicates(string input) |
| Sec 26 B#29 | Section 26: String Manipulation, DateTime &amp; Math | Defines access-modified member outside enclosing type | public string ReverseWords(string sentence) |
| Sec 26 B#30 | Section 26: String Manipulation, DateTime &amp; Math | Defines access-modified member outside enclosing type | public string ToTitleCase(string sentence) |
| Sec 26 B#31 | Section 26: String Manipulation, DateTime &amp; Math | Defines access-modified member outside enclosing type | public string FindLongestWord(string sentence) |
| Sec 26 B#32 | Section 26: String Manipulation, DateTime &amp; Math | Defines access-modified member outside enclosing type | // Note: This is a simplified version. A full implementation is much more comple |
| Sec 26 B#33 | Section 26: String Manipulation, DateTime &amp; Math | Defines access-modified member outside enclosing type | public int IndexOf(string haystack, string needle) |
| Sec 26 B#34 | Section 26: String Manipulation, DateTime &amp; Math | Defines access-modified member outside enclosing type | public bool IsValidIpAddress(string ip) |
| Sec 28 B#1 | Section 28: Exception Handling &amp; Defensive Programming | Defines access-modified member outside enclosing type | public void ProcessUserInput() |
| Sec 28 B#8 | Section 28: Exception Handling &amp; Defensive Programming | Defines access-modified member outside enclosing type | public void ProcessUser(User user) |
| Sec 28 B#11 | Section 28: Exception Handling &amp; Defensive Programming | Defines access-modified member outside enclosing type | public string GetMonthName(int month) |
| Sec 28 B#12 | Section 28: Exception Handling &amp; Defensive Programming | Defines access-modified member outside enclosing type | public void SetUsername(string username) |
| Sec 29 B#1 | Section 29: Advanced Exception Patterns &amp; Diagnostics | Defines access-modified member outside enclosing type | public void ProcessUserInput() |
| Sec 29 B#8 | Section 29: Advanced Exception Patterns &amp; Diagnostics | Defines access-modified member outside enclosing type | public void ProcessUser(User user) |
| Sec 29 B#11 | Section 29: Advanced Exception Patterns &amp; Diagnostics | Defines access-modified member outside enclosing type | public string GetMonthName(int month) |
| Sec 29 B#12 | Section 29: Advanced Exception Patterns &amp; Diagnostics | Defines access-modified member outside enclosing type | public void SetUsername(string username) |
| Sec 30 B#10 | Section 30: C# 9 &amp; C# 10 Features (.NET 5 &amp; 6) | Defines access-modified member outside enclosing type | // In a project with <Nullable>enable</Nullable> |
| Sec 30 B#16 | Section 30: C# 9 &amp; C# 10 Features (.NET 5 &amp; 6) | Defines access-modified member outside enclosing type | { |
| Sec 30 B#20 | Section 30: C# 9 &amp; C# 10 Features (.NET 5 &amp; 6) | Defines access-modified member outside enclosing type | public string GetShapeDescription(Shape shape) => shape switch |
| Sec 30 B#21 | Section 30: C# 9 &amp; C# 10 Features (.NET 5 &amp; 6) | Defines access-modified member outside enclosing type | public string CategorizeTemperature(double temp) => temp switch |
| Sec 30 B#24 | Section 30: C# 9 &amp; C# 10 Features (.NET 5 &amp; 6) | Defines access-modified member outside enclosing type | public string GetGameResult(string player1Move, string player2Move) => |
| Sec 30 B#46 | Section 30: C# 9 &amp; C# 10 Features (.NET 5 &amp; 6) | Defines access-modified member outside enclosing type | public void ProcessData(List<int> numbers) |
| Sec 31 B#5 | Section 31: Threading &amp; Synchronization Primitives | Defines access-modified member outside enclosing type | public static void Worker() |
| Sec 31 B#6 | Section 31: Threading &amp; Synchronization Primitives | Defines access-modified member outside enclosing type | public static void Worker(object data) |
| Sec 31 B#19 | Section 31: Threading &amp; Synchronization Primitives | Defines static Main(...) without enclosing class | // This semaphore will only allow 3 threads access at a time. |
| Sec 31 B#20 | Section 31: Threading &amp; Synchronization Primitives | Defines access-modified member outside enclosing type | // A named Mutex can be shared across processes. |
| Sec 31 B#23 | Section 31: Threading &amp; Synchronization Primitives | Defines static Main(...) without enclosing class | // Initialize the event to wait for 3 signals. |
| Sec 32 B#8 | Section 32: Tasks &amp; Task Parallel Library (TPL) | Defines access-modified member outside enclosing type | public static Task Run(Action action); |
| Sec 32 B#9 | Section 32: Tasks &amp; Task Parallel Library (TPL) | Defines access-modified member outside enclosing type | public Task<TResult> StartNew(Func<TResult> function, |
| Sec 32 B#19 | Section 32: Tasks &amp; Task Parallel Library (TPL) | Defines access-modified member outside enclosing type | public static void HandleExceptionsWithWait() |
| Sec 32 B#21 | Section 32: Tasks &amp; Task Parallel Library (TPL) | Defines access-modified member outside enclosing type | public static void HandleExceptionsWithHandleMethod() |
| Sec 32 B#22 | Section 32: Tasks &amp; Task Parallel Library (TPL) | Defines access-modified member outside enclosing type | public static void SimpleContinuation() |
| Sec 32 B#23 | Section 32: Tasks &amp; Task Parallel Library (TPL) | Defines access-modified member outside enclosing type | public static void ContinuationWithResult() |
| Sec 32 B#24 | Section 32: Tasks &amp; Task Parallel Library (TPL) | Defines access-modified member outside enclosing type | public static void ContinuationWithOptions() |
| Sec 32 B#25 | Section 32: Tasks &amp; Task Parallel Library (TPL) | Defines access-modified member outside enclosing type | public static void ContinuationChain() |
| Sec 32 B#28 | Section 32: Tasks &amp; Task Parallel Library (TPL) | Defines access-modified member outside enclosing type | public static void MyCancellableOperation(CancellationToken cancellationToken) |
| Sec 34 B#11 | Section 34: C# 11 New Features (.NET 7) | Defines access-modified member outside enclosing type | public static void ProcessArguments(string[] args) |
| Sec 34 B#12 | Section 34: C# 11 New Features (.NET 7) | Defines access-modified member outside enclosing type | public static void AnalyzeLogEntry(string[] logEntry) |
| Sec 34 B#13 | Section 34: C# 11 New Features (.NET 7) | Defines access-modified member outside enclosing type | public static void ProcessPacketHeader(byte[] header) |
| Sec 34 B#19 | Section 34: C# 11 New Features (.NET 7) | Defines access-modified member outside enclosing type | public static void AnalyzeData(object data) |
| Sec 35 B#4 | Section 35: C# 12 New Features (.NET 8) | Defines access-modified member outside enclosing type | { |
| Sec 35 B#16 | Section 35: C# 12 New Features (.NET 8) | Defines access-modified member outside enclosing type | // Before C# 12, this was not allowed: |
| Sec 36 B#1 | Section 36: C# 13 Innovations (.NET 9) | Defines access-modified member outside enclosing type | // Zero-allocation invocation with ReadOnlySpan<T>: |

## 8. Multi-line Type Definitions Omitting `using` Directives

Type examples relying on namespaces (`System.Threading.Tasks`, `System.Collections.Generic`, etc.) omitted for brevity (assuming implicit usings or project-wide imports).

| Block | Section | Inferred Namespace(s) | First Line |
| --- | --- | --- | --- |
| Sec 10 B#8 | Section 10: Inheritance, Hiding &amp; Overriding | System.Collections.Generic | public class Animal |
| Sec 11 B#4 | Section 11: Abstract Classes &amp; Interfaces | System.Collections.Generic | public interface ISaveable |
| Sec 16 B#2 | Section 16: Generics (Classes, Methods, Constraints) | System.Collections.Generic | // 'T' is a placeholder for whatever type we want this repository to handle. |
| Sec 19 B#3 | Section 19: Garbage Collection, Destructors &amp; IDisposable | System.IO | public class FileLogger : IDisposable |
| Sec 22 B#9 | Section 22: Collections (Lists, Dictionaries, Sets, Queues) | System.Collections.Generic | public class Product |
| Sec 22 B#20 | Section 22: Collections (Lists, Dictionaries, Sets, Queues) | System.Collections.Generic | public class Student |
| Sec 22 B#21 | Section 22: Collections (Lists, Dictionaries, Sets, Queues) | System.Collections.Generic | public class Player |
| Sec 22 B#26 | Section 22: Collections (Lists, Dictionaries, Sets, Queues) | System.Collections.Generic | public class Song |
| Sec 22 B#28 | Section 22: Collections (Lists, Dictionaries, Sets, Queues) | System.Collections.Generic | public class Product : IComparable<Product> |
| Sec 25 B#4 | Section 25: LINQ (Language-Integrated Query) | System.Collections.Generic | public class Product |
| Sec 25 B#9 | Section 25: LINQ (Language-Integrated Query) | System.Collections.Generic | public class Product |
| Sec 27 B#12 | Section 27: File I/O, Streams, Serialization &amp; Encoding | System.Text.Json | public class User |
| Sec 30 B#7 | Section 30: C# 9 &amp; C# 10 Features (.NET 5 &amp; 6) | System.Collections.Generic | // No need for 'using System.Linq;' or 'using System.Collections.Generic;' |
| Sec 30 B#8 | Section 30: C# 9 &amp; C# 10 Features (.NET 5 &amp; 6) | System.Collections.Generic | // No need for 'using System.Linq;' or 'using System.Collections.Generic;' |
| Sec 30 B#13 | Section 30: C# 9 &amp; C# 10 Features (.NET 5 &amp; 6) | System.Collections.Generic | // A class to demonstrate with |
| Sec 30 B#34 | Section 30: C# 9 &amp; C# 10 Features (.NET 5 &amp; 6) | System.Collections.Generic | // A record with a mutable collection property. |
| Sec 31 B#9 | Section 31: Threading &amp; Synchronization Primitives | System.Collections.Generic | class Program |
| Sec 31 B#16 | Section 31: Threading &amp; Synchronization Primitives | System.Collections.Generic | class Program |
| Sec 32 B#17 | Section 32: Tasks &amp; Task Parallel Library (TPL) | System.Threading.Tasks / System.Threading | public class UserProcessor |
| Sec 32 B#18 | Section 32: Tasks &amp; Task Parallel Library (TPL) | System.Threading.Tasks / System.Threading, System.Collections.Generic | public class TaskExceptionExample |
| Sec 35 B#12 | Section 35: C# 12 New Features (.NET 8) | System.Collections.Generic | public class DataProcessor |

