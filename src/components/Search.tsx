// Astro will do the job of bundling everything for you
import type { Results, AnyOrama } from "@orama/orama";
import FluentSearch24Regular from "~icons/fluent/search-24-regular";

import { getOramaDB, search } from "@orama/plugin-astro/client";
import { For, createSignal } from "solid-js";

/**
 * Represents the structure of a document in the system.
 * This interface is designed to capture the essential
 * elements of a document, including its path, title,
 * header, and content.
 */
interface Document {
  /**
   * The path to the document. This is typically a URL or a file path
   * that uniquely identifies the document within the system.
   */
  path: string;

  /**
   * The title of the document. This is a brief, descriptive
   * title that summarizes the document's content or purpose.
   */
  title: string;

  /**
   * The main header of the document. This is often used as a more
   * prominent title within the document itself, possibly more detailed
   * than the title used in listings or navigation.
   */
  h1: string;

  /**
   * The main content of the document. This can include text, formatted
   * content, or even encoded data that represents the primary information
   * or message the document intends to convey.
   */
  content: string;
}

// We load the DB that we generated at build time, this is an asynchronous
// operation, so we must either await, or rely on `.then` calls.
// Load the DB generated at build time as a promise.
const dbPromise = () =>
  "document" in globalThis ? getOramaDB<AnyOrama<Document>>("mydb") : null;

/**
 * Defines the shape of the search state including the input and results.
 */
interface SearchProps {
  input: string | null;
  results: Results<Document>;
}

// Define default values for the search context.
const SEARCH_DEFAULTS: SearchProps = {
  input: null,
  results: {
    count: 0,
    hits: [],
    elapsed: {
      raw: 0,
      formatted: "0ms",
    },
  },
};

// Create reactive signals for input and results with initial values
const [input, setInput] = createSignal(SEARCH_DEFAULTS.input);
const [results, setResults] = createSignal(SEARCH_DEFAULTS.results);

/**
 * SearchProvider component provides search-related context to its children.
 *
 * @param props - Optional initial values for the search input and results.
 */
async function performSearch(newInput: string) {
  setInput(newInput);

  try {
    const db = await dbPromise();
    if (!db) return;

    const searchResults = await search(db, {
      term: newInput,
      properties: "*",
    });
    setResults(searchResults);

    console.log({
      newInput,
      searchResults,
    });
  } catch (e) {
    console.warn(e);
  }
}

/**
 * SearchInput component for handling search input.
 * It captures user input and triggers the search.
 */
function SearchInput() {
  /**
   * handleInput - Event handler for input changes.
   * It updates the search context with the new input value.
   *
   * @param {Event} event - The input event.
   */
  function handleInput(event: Event) {
    const target = event.target as HTMLInputElement;
    console.log({
      value: target.value,
    });

    performSearch(target.value);
  }

  return (
    <div class="flex items-center rounded-xl bg-white dark:bg-black border dark:border-slate-400 pl-2 pr-4 py-1 gap-1">
      <div class="px-2">
        <FluentSearch24Regular />
      </div>

      <input
        class="py-1 text-base placeholder:text-slate-400 flex-auto bg-transparent border-transparent outline-none focus-visible:outline-none focus-visible:shadow-none"
        type="search"
        value={input() || ""}
        placeholder="Search..."
        oninput={handleInput}
      />

      <kbd class="flex gap-1 text-xs font-sans">
        <abbr
          title="Command"
          class="px-1 rounded-md no-underline text-slate-400 dark:text-slate-300 border bg-slate-50 dark:bg-slate-700 border-slate-100 dark:border-slate-500"
        >
          ⌘ + <span class="font-mono">K</span>
        </abbr>
      </kbd>
    </div>
  );
}

/**
 * SearchResults component for displaying search results.
 * It fetches and renders the results from the search context.
 */
function SearchResults() {
  console.log({
    list: results(),
  });

  /* Render the search result item. Modify as needed to display relevant data */
  return (
    <div class="py-4">
      <ul class="list-disc hover-link">
        {/* Iterate over search results and render each item */}
        <For each={results().hits}>
          {(hit, i) => (
            <li>
              <a href={hit.document.path}>{hit.document.title}</a>
            </li>
          )}
        </For>
      </ul>
    </div>
  );
}

/**
 * Search component encapsulates the entire search functionality.
 * It uses the SearchProvider to establish a context for search-related data,
 * and renders the SearchInput and SearchResults components.
 */
export function Search() {
  return (
    <div>
      {/* Search input field for user input */}
      <SearchInput />
      {/* Display area for search results */}
      <SearchResults />
    </div>
  );
}
