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
          <p>
            Note that even though npm comes with Node.js, you may have to update
            npm after you've downloaded Node.js. If your npm is working,
            disregard this step. To update npm to the latest version, type the
            following in the terminal:
            <pre>
              <code>sudo npm install npm@latest -g</code>
            </pre>
          </p>
          <hr />

          <h2>Installation</h2>
          <p>
            In the terminal, cd into the template folder and type:
            <pre>
              <code>npm i</code>
            </pre>
          </p>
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
          <p>
            The Sass folder structure roughly follows the 7-1 pattern shown{" "}
            <a
              href="https://www.learnhowtoprogram.com/user-interfaces/building-layouts-preprocessors/7-1-sass-architecture"
              target="_blank"
            >
              here
            </a>
            . If you have any questions about the source code or the folder
            structure, send an e-mail.
          </p>
          <hr />

          <h2>Development</h2>
          <p>
            In the terminal, cd into the template folder and type:
            <pre>
              <code>npm run start</code>
            </pre>
            This opens the project on localhost and allows you to use Webpack
            with a development server that provides live reloading.
          </p>
          <hr />

          <h2>Production</h2>
          <p>
            In the terminal, cd into the template folder and type:
            <pre>
              <code>npm run build</code>
            </pre>
            Webpack will bundle the source code into a ./dist directory in the
            template root folder. Configure your server to serve these files as
            static assets. Check that everything displays correctly when you
            navigate to your website's URL. Some services, like Heroku, will run
            the package.json "build" script automatically for Node.js
            deployments — in this case, you do not have to run "npm run build".
          </p>
          <hr />

          <h2>Assets</h2>
          <p>
            <li>Fonts — Google Fonts</li>
            <li>Icons — Font Awesome</li>
            <li>Images — Built with Figma, Unsplash and Iconify</li>
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Documentation;
