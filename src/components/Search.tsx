// Astro will do the job of bundling everything for you
import type { ComponentProps, Accessor, Setter } from "solid-js";

import { createSignal, createContext, useContext, For } from "solid-js";
import { getOramaDB, search } from "@orama/plugin-astro/client";

import FluentSearch24Regular from "~icons/fluent/search-24-regular";

// We load the DB that we generated at build time, this is an asynchronous
// operation, so we must either await, or rely on `.then` calls.
// Load the DB generated at build time as a promise.
// const dbPromise = getOramaDB("mydb");

/**
 * Defines the shape of the search state including the input and results.
 */
interface SearchProps {
  input: string | null;
  results: Awaited<ReturnType<typeof search>>;
}

interface SearchProviderProps {
  initialInput?: string | null;
  initialResults?: Awaited<ReturnType<typeof search>>;
}

/**
 * Describes the context for the search, including the state and a function to perform a search.
 */
type SearchContextProps = {
  input: Accessor<string | null>;
  results: Accessor<Awaited<ReturnType<typeof search>>>;
  performSearch: (input: string) => void;
};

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

// Create the search context with the default values.
export const SearchContext = createContext<SearchContextProps>({
  input: () => SEARCH_DEFAULTS.input,
  results: () => SEARCH_DEFAULTS.results,
  performSearch: () => {},
});

/**
 * SearchProvider component provides search-related context to its children.
 * 
 * @param props - Optional initial values for the search input and results.
 */
export function SearchProvider({ initialInput = null, initialResults = SEARCH_DEFAULTS.results, children }: SearchProviderProps & ComponentProps<"div">) {
  // Create reactive signals for input and results with initial values
  const [input, setInput] = createSignal(initialInput);
  const [results, setResults] = createSignal(initialResults);

  async function performSearch(newInput: string) {
    setInput(newInput);
    // const db = await dbPromise;
    // const searchResults = await search(db, { term: newInput });
    // setResults(searchResults);
  }

  return (
    <SearchContext.Provider value={{ input, results, performSearch }}>
      {children}
    </SearchContext.Provider>
  );
}


/**
 * Search component encapsulates the entire search functionality.
 * It uses the SearchProvider to establish a context for search-related data,
 * and renders the SearchInput and SearchResults components.
 */
export function Search() {
  return (
    <SearchProvider>
      <div>
        {/* Search input field for user input */}
        <SearchInput />
        {/* Display area for search results */}
        <SearchResults />
      </div>
    </SearchProvider>
  );
}

/**
 * SearchInput component for handling search input.
 * It captures user input and triggers the search.
 */
export function SearchInput() {
  const { input, performSearch } = useContext(SearchContext);

  /**
   * handleInput - Event handler for input changes.
   * It updates the search context with the new input value.
   * 
   * @param {Event} event - The input event.
   */
  function handleInput(event: Event) {
    const target = event.target as HTMLInputElement;
    performSearch(target.value);
  }

  return (
    <div class="flex items-center rounded-xl bg-white border pl-2 pr-4 py-1 gap-1">
      <div class="px-2">
        <FluentSearch24Regular />
      </div>

      <input
        class="py-1 text-base placeholder:text-slate-400 flex-auto bg-transparent border-transparent outline-none focus-visible:outline-none focus-visible:shadow-none"
        value={input() || ""}
        placeholder="Search..."
        onInput={handleInput}
      />

      <kbd class="flex gap-1 text-xs font-sans font-semibold dark:text-slate-500">
        <abbr
          title="Command"
          class="px-1 rounded-md no-underline text-slate-400 dark:text-slate-500 border bg-slate-50 border-slate-100"
        >
          ⌘ + K
        </abbr>
      </kbd>
    </div>
  );
}

/**
 * SearchResults component for displaying search results.
 * It fetches and renders the results from the search context.
 */
export function SearchResults() {
  const { results } = useContext(SearchContext);

  console.log({
    list: results()
  })

  /* Render the search result item. Modify as needed to display relevant data */
  return (
    <div class="py-4">
      <ul>
        {/* Iterate over search results and render each item */}
        {/* <For each={results().hits}>
          {(hit, i) => (
            <li>
              {hit.title}
            </li>
          )}
        </For> */}
      </ul>
    </div>
  );
}
