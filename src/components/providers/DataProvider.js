import axios from 'axios';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState
} from 'react';

const API_URL = 'https://rickandmortyapi.com/api/character/';

const emptyQuery = () => ({
  name: '',
  status: '',
  gender: '',
  species: ''
});

export function DataProvider({ children }) {
  const [activePage, setActivePage] = useState(0);
  const [characters, setCharacters] = useState([]);
  const [isFetching, setIsFetching] = useState(false);
  const [isError, setIsError] = useState(false);
  const [info, setInfo] = useState({});
  const [query, setQuery] = useState(emptyQuery);

  const apiURL = useMemo(() => {
    const params = new URLSearchParams();

    if (query.name.trim()) {
      params.set('name', query.name.trim());
    }

    if (query.status) {
      params.set('status', query.status);
    }

    if (query.gender) {
      params.set('gender', query.gender);
    }

    if (query.species.trim()) {
      params.set('species', query.species.trim());
    }

    params.set('page', String(activePage + 1));
    const qs = params.toString();

    return `${API_URL}?${qs}`;
  }, [query, activePage]);

  const fetchData = useCallback(async (url) => {
    setIsFetching(true);
    setIsError(false);

    try {
      const { data } = await axios.get(url);

      setCharacters(data.results ?? []);
      setInfo(data.info ?? {});
    } catch (e) {
      console.error(e);
      setIsError(true);
      setCharacters([]);
      setInfo({ pages: 0 });
    } finally {
      setIsFetching(false);
    }
  }, []);

  useEffect(() => {
    fetchData(apiURL);
  }, [apiURL, fetchData]);

  const applyQuery = useCallback((partial) => {
    setActivePage(0);
    setQuery((prev) => ({ ...prev, ...partial }));
  }, []);

  const resetQuery = useCallback(() => {
    setActivePage(0);
    setQuery(emptyQuery());
  }, []);

  const dataValue = useMemo(
    () => ({
      activePage,
      setActivePage,
      apiURL,
      characters,
      isFetching,
      isError,
      info,
      query,
      applyQuery,
      resetQuery
    }),
    [
      activePage,
      apiURL,
      applyQuery,
      characters,
      isError,
      info,
      isFetching,
      query,
      resetQuery
    ]
  );

  return (
    <DataContext.Provider value={dataValue}>{children}</DataContext.Provider>
  );
}

const DataContext = createContext({});

export const useData = () => useContext(DataContext);
