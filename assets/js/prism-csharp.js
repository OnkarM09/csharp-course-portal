/**
 * C# Masterclass - Zero-Dependency Client-Side C# Syntax Highlighter
 * Offline-first, fast regex tokenizer for C# 9-14, XML, JSON, and Console Output.
 */

(function () {
  'use strict';

  const CSHARP_KEYWORDS = new Set([
    'abstract', 'as', 'base', 'bool', 'break', 'byte', 'case', 'catch', 'char',
    'checked', 'class', 'const', 'continue', 'decimal', 'default', 'delegate',
    'do', 'double', 'else', 'enum', 'event', 'explicit', 'extern', 'false',
    'finally', 'fixed', 'float', 'for', 'foreach', 'goto', 'if', 'implicit',
    'in', 'int', 'interface', 'internal', 'is', 'lock', 'long', 'namespace',
    'new', 'null', 'object', 'operator', 'out', 'override', 'params', 'private',
    'protected', 'public', 'readonly', 'ref', 'return', 'sbyte', 'sealed',
    'short', 'sizeof', 'stackalloc', 'static', 'string', 'struct', 'switch',
    'this', 'throw', 'true', 'try', 'typeof', 'uint', 'ulong', 'unchecked',
    'unsafe', 'ushort', 'using', 'virtual', 'void', 'volatile', 'while',
    'async', 'await', 'var', 'record', 'init', 'yield', 'when', 'scoped',
    'file', 'required', 'field', 'nint', 'nuint', 'get', 'set', 'value', 'global',
    'and', 'or', 'not', 'with', 'allows'
  ]);

  const CSHARP_BUILTIN_TYPES = new Set([
    'Task', 'ValueTask', 'Action', 'Func', 'Predicate', 'List', 'Dictionary',
    'IEnumerable', 'IEnumerator', 'ICollection', 'IList', 'IComparable', 'IComparer',
    'IEquatable', 'IQueryable', 'IFormatProvider', 'ISpanFormattable', 'INumber',
    'Span', 'ReadOnlySpan', 'Memory', 'ReadOnlyMemory',
    'Console', 'Thread', 'ThreadPool', 'Stopwatch', 'Regex', 'Match', 'MatchCollection',
    'DateTime', 'DateOnly', 'TimeOnly', 'TimeSpan', 'Math', 'Convert', 'Encoding',
    'Object', 'String', 'Int32', 'Int64', 'Boolean', 'Decimal', 'Double', 'Single', 'Char',
    'Array', 'Enum', 'Delegate', 'MulticastDelegate', 'EventArgs', 'EventHandler',
    'Exception', 'AggregateException', 'ArgumentNullException', 'ArgumentException',
    'ArgumentOutOfRangeException', 'InvalidOperationException', 'IndexOutOfRangeException',
    'OperationCanceledException', 'DivideByZeroException', 'FormatException',
    'FileNotFoundException', 'WebException', 'ExceptionDispatchInfo',
    'CancellationToken', 'CancellationTokenSource', 'Lock', 'Monitor', 'Interlocked',
    'SemaphoreSlim', 'Mutex', 'ManualResetEventSlim', 'AutoResetEvent',
    'TaskCreationOptions', 'TaskContinuationOptions', 'TaskScheduler', 'TaskStatus',
    'SynchronizationContext', 'StringBuilder', 'StringComparison', 'StringSplitOptions',
    'Guid', 'Nullable', 'File', 'Directory', 'Path', 'FileInfo', 'DirectoryInfo', 'DriveInfo',
    'Stream', 'FileStream', 'MemoryStream', 'StreamReader', 'StreamWriter',
    'BinaryReader', 'BinaryWriter', 'JsonSerializer', 'JsonSerializerOptions', 'XmlSerializer',
    'ArrayList', 'HashSet', 'Queue', 'Stack', 'LinkedList', 'SortedList',
    'SortedDictionary', 'SortedSet', 'ConcurrentBag', 'ConcurrentDictionary', 'ConcurrentQueue',
    'Unsafe', 'MemoryMarshal'
  ]);

  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function highlightCSharp(code) {
    // Comments, raw strings ("""..."""), verbatim/interpolated strings, preprocessor, numbers, identifiers, punctuation
    const tokenRegex = /(\/\/.*$|\/\*[\s\S]*?\*\/)|(\$*"{3,}[\s\S]*?"{3,}|@\$"(?:""|[^"])*"|\$@"(?:""|[^"])*"|@"(?:""|[^"])*"|\$?"(?:\\.|[^"\\])*"|'\\?.')|(^\s*#\w+)|(\b0x[0-9a-fA-F_]+|\b\d[\d_]*(?:\.[\d_]+)?(?:[eE][+-]?\d+)?(?:[fFmMdDuUlL]|UL|lu)?\b)|(\b[A-Za-z_][A-Za-z0-9_]*\b)|([{}()\[\],;.=<>+\-*\/%&|^!~?:])/gm;

    let result = '';
    let lastIndex = 0;
    let match;

    while ((match = tokenRegex.exec(code)) !== null) {
      if (match.index > lastIndex) {
        result += escapeHtml(code.slice(lastIndex, match.index));
      }
      lastIndex = tokenRegex.lastIndex;

      const [, comment, str, preproc, num, ident, punct] = match;

      if (comment) {
        result += `<span class="token-comment">${escapeHtml(comment)}</span>`;
      } else if (str) {
        result += `<span class="token-string">${escapeHtml(str)}</span>`;
      } else if (preproc) {
        result += `<span class="token-preprocessor">${escapeHtml(preproc)}</span>`;
      } else if (num) {
        result += `<span class="token-number">${escapeHtml(num)}</span>`;
      } else if (ident) {
        if (CSHARP_KEYWORDS.has(ident)) {
          result += `<span class="token-keyword">${escapeHtml(ident)}</span>`;
        } else if (CSHARP_BUILTIN_TYPES.has(ident) || (ident.startsWith('I') && ident.length > 2 && ident[1] === ident[1].toUpperCase() && /[a-z]/.test(ident))) {
          result += `<span class="token-type">${escapeHtml(ident)}</span>`;
        } else {
          const rest = code.slice(lastIndex);
          if (/^\s*\(/.test(rest)) {
            result += `<span class="token-function">${escapeHtml(ident)}</span>`;
          } else {
            result += escapeHtml(ident);
          }
        }
      } else if (punct) {
        result += `<span class="token-punctuation">${escapeHtml(punct)}</span>`;
      }
    }

    if (lastIndex < code.length) {
      result += escapeHtml(code.slice(lastIndex));
    }

    return result;
  }

  function highlightJson(code) {
    const tokenRegex = /("(?:\\.|[^"\\])*")(\s*:)?|\b(true|false|null)\b|(-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)|([{}[\],:])/g;
    let result = '';
    let lastIndex = 0;
    let match;

    while ((match = tokenRegex.exec(code)) !== null) {
      if (match.index > lastIndex) {
        result += escapeHtml(code.slice(lastIndex, match.index));
      }
      lastIndex = tokenRegex.lastIndex;

      const [, str, colon, kw, num, punct] = match;
      if (str && colon) {
        result += `<span class="token-property">${escapeHtml(str)}</span><span class="token-punctuation">${escapeHtml(colon)}</span>`;
      } else if (str) {
        result += `<span class="token-string">${escapeHtml(str)}</span>`;
      } else if (kw) {
        result += `<span class="token-keyword">${escapeHtml(kw)}</span>`;
      } else if (num) {
        result += `<span class="token-number">${escapeHtml(num)}</span>`;
      } else if (punct) {
        result += `<span class="token-punctuation">${escapeHtml(punct)}</span>`;
      }
    }

    if (lastIndex < code.length) {
      result += escapeHtml(code.slice(lastIndex));
    }

    return result;
  }

  function highlightXml(code) {
    const tokenRegex = /(<!--[\s\S]*?-->)|(<\/?)([A-Za-z0-9_\-]+)([\s\S]*?)(\/?>)/g;
    let result = '';
    let lastIndex = 0;
    let match;

    while ((match = tokenRegex.exec(code)) !== null) {
      if (match.index > lastIndex) {
        result += escapeHtml(code.slice(lastIndex, match.index));
      }
      lastIndex = tokenRegex.lastIndex;

      const [, comment, openPunct, tagName, attrs, closePunct] = match;
      if (comment) {
        result += `<span class="token-comment">${escapeHtml(comment)}</span>`;
      } else if (tagName) {
        result += `<span class="token-punctuation">${escapeHtml(openPunct)}</span><span class="token-tag">${escapeHtml(tagName)}</span>`;
        if (attrs) {
          const attrRegex = /([A-Za-z0-9_\-]+)(?:(=)("[^"]*"|'[^']*'))?/g;
          let aMatch;
          let aLast = 0;
          let aRes = '';
          while ((aMatch = attrRegex.exec(attrs)) !== null) {
            if (aMatch.index > aLast) aRes += escapeHtml(attrs.slice(aLast, aMatch.index));
            aLast = attrRegex.lastIndex;
            aRes += `<span class="token-attr-name">${escapeHtml(aMatch[1])}</span>`;
            if (aMatch[2]) {
              aRes += `<span class="token-punctuation">${escapeHtml(aMatch[2])}</span>`;
              aRes += `<span class="token-attr-value">${escapeHtml(aMatch[3])}</span>`;
            }
          }
          if (aLast < attrs.length) aRes += escapeHtml(attrs.slice(aLast));
          result += aRes;
        }
        result += `<span class="token-punctuation">${escapeHtml(closePunct)}</span>`;
      }
    }

    if (lastIndex < code.length) {
      result += escapeHtml(code.slice(lastIndex));
    }

    return result;
  }

  function applyHighlighting() {
    const codeBlocks = document.querySelectorAll('pre code');
    codeBlocks.forEach(block => {
      if (block.dataset.highlighted === 'true') return;
      const raw = block.textContent;
      const container = block.closest('.code-block-container');
      const labelEl = container ? container.querySelector('.code-lang-label') : null;
      const isOutputLabel = labelEl && /output/i.test(labelEl.textContent);

      if (block.classList.contains('language-xml') || block.classList.contains('language-html')) {
        block.innerHTML = highlightXml(raw);
        if (container && isOutputLabel) container.classList.add('code-block-output');
      } else if (block.classList.contains('language-json')) {
        block.innerHTML = highlightJson(raw);
        if (container && isOutputLabel) container.classList.add('code-block-output');
      } else if (
        block.classList.contains('language-plaintext') ||
        block.classList.contains('language-text') ||
        block.classList.contains('language-bash') ||
        block.classList.contains('language-shell')
      ) {
        block.innerHTML = escapeHtml(raw);
        if (container) container.classList.add('code-block-output');
      } else {
        block.innerHTML = highlightCSharp(raw);
      }
      block.dataset.highlighted = 'true';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyHighlighting);
  } else {
    applyHighlighting();
  }

  window.highlightCSharp = highlightCSharp;
  window.highlightXml = highlightXml;
  window.highlightJson = highlightJson;
})();
