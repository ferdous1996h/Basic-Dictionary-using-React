import { FaSearch } from 'react-icons/fa';
import { useState, useEffect } from 'react';
import axios from 'axios';
export default function App() {
  const [searchWord, setSearchWord] = useState(null);
  const [searchInf0, setSearchInfo] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  function punchInput(formData) {
    const data = formData.get('searchValue');
    if (data) {
      setLoading(true);
      setError(null);
      setSearchWord(data);
    }
  }
  useEffect(() => {
    if (searchWord) {
      axios
        .get(`https://api.dictionaryapi.dev/api/v2/entries/en/${searchWord}`)
        .then(res => {
          if (res.status === 200) {
            setSearchInfo(res.data);
          }
        })
        .catch(err => {
          if (err) {
            setSearchInfo([]);
            setError('⚠️The word you are searching, not found ... ...');
          }
          console.log(err);
        })
        .finally(() => setLoading(false));
    }
  }, [searchWord]);
  console.log(searchInf0);
  return (
    <main className="app">
      <section className="app_Top">
        <h1 className="head_Title">Free Dictionary</h1>
        <form action={punchInput} className="appForm">
          <input type="text" id="searchID" name="searchValue" />
          <button type="submit">
            <FaSearch className="icon_img" />
          </button>
        </form>
      </section>
      {error && <h3>{error}</h3>}
      {loading && <h3>Loading... ...</h3>}
      {searchInf0.length > 0 && (
        <section className="app_Bottom">
          <h2>{searchInf0[0].word}</h2>
          <h3>Parts of speech:</h3>
          <p>{searchInf0[0].meanings[0].partOfSpeech}</p>

          <h3>Definition:</h3>
          <p>{searchInf0[0].meanings[0]?.definitions[0]?.definition}</p>
          <h3>Example:</h3>
          <p>
            {
              searchInf0[0].meanings[0]?.definitions.find(ele =>
                ele.hasOwnProperty('example'),
              )?.example
            }
          </p>
        </section>
      )}
    </main>
  );
}
