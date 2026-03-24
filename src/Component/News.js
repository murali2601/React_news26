import { useState, useEffect } from 'react'
import Render from './Render.js'
import React from 'react'

export default function News({ category, country }) {
  const [news, setNews] = useState([]);

  useEffect(() => {
    const apiKey = 'b27b07ef60e146768ebae0f0419144f4';
    const url = `https://newsapi.org/v2/top-headlines?country=${country}&category=${category}&apiKey=${apiKey}`;
    fetch(url,{
      headers: {
        'X-Api-Key': apiKey,
      },
    })
      .then((response) => response.json())
      .then((data) => setNews(data.articles))
      .catch((err) => {
        alert(err);
      });
    //  console.log(news);
  }, [category, country]);

  return (
    <>
      <div className="m-4">
        <div className="row">
          <h3 className="text-center p-5">Category : {category.toUpperCase()}</h3>
         {
            news.map((n, pos) => {
              
             return <div className="col-md-3" key={pos}>
                <Render
                  source={n.source.name}
                  title={n.title.slice(0,40)}
                  description={n.description}
                  image={n.urlToImage}
                  url={n.url}
                  author={n.author}
                  time={n.publishedAt}
                  category={category}
                />
              </div>
            })
          }   
        </div>
      </div>
    </>
  );
}
