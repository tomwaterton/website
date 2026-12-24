import React, { useState } from "react";
import { Seo } from "../components/seo";
import { graphql, Link } from "gatsby";
import Layout from "../components/layout";
import ContentWidth from "../components/contentWidth";
import AnimatedCount from "../components/animatedCount";
import bookshelves_photo from "../images/reading/bookshelves.jpeg";

const countLabels = {
  all: ["work read", "works read"],
  favourite: ["favourite", "favourites"],
  "re-read": ["work re-read", "works re-read"],
  novel: ["novel read", "novels read"],
  novella: ["novella / short novel read", "novellas / short novels read"],
  shorts: ["short story collection read", "short story collections read"],
  memoir: ["memoir read", "memoirs read"],
  play: ["play read", "plays read"]
};

const ReadingFictionPage = ({ data }) => {
  const [filter, setFilter] = useState("all");

  const whichFictionToRender = () => {
    const allFiction = data.allFictionJson.nodes;
    let fictionToRenderArray;
    if (filter === "all") {
      fictionToRenderArray = allFiction;
    } else {
      fictionToRenderArray = allFiction.filter((fiction) =>
        fiction.categories.includes(filter)
      );
    }
    return fictionToRenderArray;
  };

  const fictionToRender = whichFictionToRender();
  const showTypeLabel = ["all", "favourite", "re-read"].includes(filter);

  return (
    <Layout>
      <ContentWidth>
        <section className="row">
          <div className="column books">
            <h1 id="reading-fiction">Reading fiction</h1>
            <p>
              <em>
                For me, reading fiction is one of life’s great pleasures. This
                page lists the works I’ve enjoyed over recent years. I’ve
                included memoirs here as they often blur the line between
                fiction and non-fiction.
              </em>
            </p>
            <p>
              <em>
                You might also be interested in the following:{" "}
                <a
                  href="https://tomwaterton.medium.com/why-i-read-d044f8a01015"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Why I read
                </a>{" "}
                (article) and the{" "}
                <Link to="/recommended-books">
                  recommended (non-fiction) books
                </Link>{" "}
                page, which covers writing- and design-related books I’ve read.
              </em>
            </p>
          </div>
          <div className="column reading-photo-column">
            <img
              alt="Some of our bookshelves at home"
              className="block tilt-landscape-left tom-on-books do-not-print"
              src={bookshelves_photo}
            />
          </div>
        </section>

        <section className="row">
          <div className="flex float-right" id="myBtnContainer">
            <div
              aria-label="Filter works"
              className="filterButtonContainer"
              role="group"
            >
              <div>
                <button
                  aria-pressed={filter === "all"}
                  className={filter === "all" ? "btn active" : "btn"}
                  onClick={() => setFilter("all")}
                  type="button"
                >
                  All
                </button>
                <button
                  aria-pressed={filter === "favourite"}
                  className={filter === "favourite" ? "btn active" : "btn"}
                  onClick={() => setFilter("favourite")}
                  type="button"
                >
                  Favourites
                </button>
                <button
                  aria-pressed={filter === "re-read"}
                  className={filter === "re-read" ? "btn active" : "btn"}
                  onClick={() => setFilter("re-read")}
                  type="button"
                >
                  Re-read
                </button>
              </div>
              <div>
                <button
                  aria-pressed={filter === "novel"}
                  className={filter === "novel" ? "btn active" : "btn"}
                  onClick={() => setFilter("novel")}
                  type="button"
                >
                  Novels
                </button>
                <button
                  aria-pressed={filter === "novella"}
                  className={filter === "novella" ? "btn active" : "btn"}
                  onClick={() => setFilter("novella")}
                  type="button"
                >
                  Novellas / short novels
                </button>
                <button
                  aria-pressed={filter === "shorts"}
                  className={filter === "shorts" ? "btn active" : "btn"}
                  onClick={() => setFilter("shorts")}
                  type="button"
                >
                  Short stories
                </button>
                <button
                  aria-pressed={filter === "memoir"}
                  className={filter === "memoir" ? "btn active" : "btn"}
                  onClick={() => setFilter("memoir")}
                  type="button"
                >
                  Memoirs
                </button>
                <button
                  aria-pressed={filter === "play"}
                  className={filter === "play" ? "btn active" : "btn"}
                  onClick={() => setFilter("play")}
                  type="button"
                >
                  Plays
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="flex flex-col padding-bottom">
          <div className="fictionListContainer">
            <p aria-live="polite" className="itemCount">
              <AnimatedCount value={fictionToRender.length} />{" "}
              {countLabels[filter][fictionToRender.length === 1 ? 0 : 1]}
            </p>
            <p>
              <em>
                Works are listed alphabetically by author surname, then by
                publication date.
              </em>
            </p>
            <ul>
              <RenderFiction
                fiction={fictionToRender}
                showTypeLabel={showTypeLabel}
              />
            </ul>
          </div>

          <div className="backToTop">
            <a href="#reading-fiction">&uarr; Back to top</a>
          </div>
        </section>
      </ContentWidth>
    </Layout>
  );
};

export const query = graphql`
  {
    allFictionJson {
      nodes {
        title
        author
        datePub
        categories
      }
    }
  }
`;

export default ReadingFictionPage;

export const Head = () => (
  <Seo
    description="A personal record of the novels, novellas, plays, short stories, and memoirs Tom Waterton has read and enjoyed over recent years."
    title="Reading fiction – Tom Waterton"
  />
);

const typeLabels = {
  novel: "novel",
  novella: "novella / short novel",
  memoir: "memoir",
  play: "play",
  shorts: "short stories"
};

const getTypeLabel = (categories) => {
  const type = Object.keys(typeLabels).find((key) => categories.includes(key));
  return typeLabels[type];
};

class RenderFiction extends React.Component {
  render() {
    return this.props.fiction.map((fiction) => (
      <FictionList
        author={fiction.author}
        date={fiction.datePub}
        key={`${fiction.title}--${fiction.author}`}
        title={fiction.title}
        typeLabel={
          this.props.showTypeLabel ? getTypeLabel(fiction.categories) : null
        }
      />
    ));
  }
}

class FictionList extends React.Component {
  render() {
    return (
      <li>
        <span className="fiction_title">{this.props.title} </span>
        by <span className="fiction_author">{this.props.author} </span>
        <span className="fiction_date">
          ({this.props.typeLabel ? `${this.props.typeLabel}, ` : ""}
          {this.props.date})
        </span>
      </li>
    );
  }
}
