import React from "react";
import Footer from "./Footer";

const Documentation = () => {
  return (
    <div className="footer-item">
      <div id="documentation-section">
        <div id="documentation-container">
          <h1>Documentation</h1>
          <hr />
          <h2>Prerequisites</h2>
          <p>
            Node.js and npm{" "}
            <a href="https://nodejs.org/en/download/" target="_blank">
              (download)
            </a>
          </p>
          <hr />
          <h2>Installation</h2>
          <p>In the terminal, cd into the template folder and type:</p>
          <pre>
            <p>
              <code>npm i</code>
            </p>
          </pre>
          <hr />
          <h2>Folder structure</h2>
          <pre>
            <code>
              ├── [template name]/
              <br /> <span>{"   "}</span>├── client/
              <br /> <span>{"      "}</span>├── public/
              <br /> <span>{"      "}</span>├── src/
              <br /> <span>{"         "}</span>├── components/
              <br /> <span>{"         "}</span>├── layouts/
              <br /> <span>{"         "}</span>├── scss/
              <br /> <span>{"            "}</span>├── abstracts/
              <br /> <span>{"            "}</span>├── base/
              <br /> <span>{"            "}</span>├── components/
              <br /> <span>{"            "}</span>├── layout/
              <br /> <span>{"            "}</span>├── main.scss
              <br /> <span>{"         "}</span>├── index.js
              <br /> <span>{"         "}</span>├── index.html
              <br /> <span>{"   "}</span>├── package.json
              <br /> <span>{"   "}</span>├── package-lock.json
              <br /> <span>{"   "}</span>├── webpack.development.config.js
              <br /> <span>{"   "}</span>├── webpack.production.config.js
              <br /> <span>{"   "}</span>├── README.md
            </code>
          </pre>
          <p>The folder contents are summarized below:</p>
          <ul>
            <li>
              <p>
                <b>public: </b>Holds image assets
              </p>
            </li>
            <li>
              <p>
                <b>components: </b>Holds reusable components like buttons,
                inputs, and modals
              </p>
            </li>
            <li>
              <p>
                <b>layouts: </b>Holds page sections that make up the layout of
                the template
              </p>
            </li>
            <li>
              <p>
                <b>scss: </b>The scss folder roughly follows the{" "}
                <a
                  href="https://www.learnhowtoprogram.com/user-interfaces/building-layouts-preprocessors/7-1-sass-architecture"
                  target="_blank"
                >
                  7-1 architecture
                </a>{" "}
                and uses{" "}
                <a href="https://sass-lang.com/guide" target="_blank">
                  partials
                </a>{" "}
                to modularize CSS code
              </p>
            </li>
          </ul>

          <hr />
          <h2>Development</h2>
          <p>In the terminal, cd into the template folder and type:</p>
          <pre>
            <p>
              <code>npm run start</code>
            </p>
          </pre>
          <p>
            This opens the project on localhost and allows you to use Webpack
            with a development server that provides live reloading.
          </p>
          <hr />
          <h2>Production</h2>
          <p>In the terminal, cd into the template folder and type:</p>
          <pre>
            <p>
              <code>npm run build</code>
            </p>
          </pre>
          <p>
            Webpack will bundle the source code into a ./dist directory in the
            root folder. To deploy the website to production, configure your
            server to serve the bundled files as static assets, and you're done!
          </p>
          <hr />
          <h2>Assets</h2>
          <p>
            <li>Fonts — Google Fonts</li>
            <li>Icons — Font Awesome</li>
            <li>Images — Built with Figma and Unsplash</li>
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Documentation;
