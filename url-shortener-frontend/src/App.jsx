import { useState } from 'react'
import axios from 'axios'

function App() {
  const [originalUrl, setOriginalUrl] = useState('');
  const [shortUrl, setShortUrl] = useState('');
  const handleOriginalUrlFieldChange = (e)=>{
    setOriginalUrl(e.target.value);
  }
  const HandleUrlSubmit = async(e)=>{
    e.preventDefault();
    try{
      const res = await axios.post("http://localhost:5000/url",{
        originalUrl
      });
      setShortUrl(res.data.shortUrl);
    }
    catch(err){
      console.error("Error shortening URL:", err);
    }
  }

  return (
    <div className='flex justify-center items-center min-h-screen bg-gradient-to-r from-blue-300 via-purple-300 to-red-300'>
      <div className='bg-white p-9 rounded-2xl'>
      <h1 className="bg-gradient-to-r from-blue-400 via-purple-400 to-red-400 text-transparent bg-clip-text text-5xl font-bold mt-6 mb-6 text-center">URL Shortener</h1>
      <form onSubmit={HandleUrlSubmit}
        className="flex flex-col md:flex-row gap-4 items-center bg-white p-6 rounded-lg shadow-lg">

        <input type="text" 
          value={originalUrl} 
          onChange={handleOriginalUrlFieldChange} 
          placeholder='Enter Url'
          className="px-4 py-2 border border-gray-300 rounded w-72 focus:outline-none focus:ring-2 focus:ring-red-400"/>

        <button type="submit"
        className="px-6 py-2 bg-red-400 text-white rounded hover:bg-red-500">
          Shorten
        </button>

      </form>
      {shortUrl && (
        <div className="mt-6">
          <p className="text-lg text-center">
            Short URL:{" "}
            <a
              href={shortUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-red-500 underline"
            >
              {shortUrl}
            </a>
          </p>
        </div>
      )}
      </div>
    </div>
  )
}

export default App
