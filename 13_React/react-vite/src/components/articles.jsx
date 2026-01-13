const Articles = () => {
  return (
    <div id="article" className="grid grid-rows-3 gap-y-5 mt-1">
      <article
        id="article1"
        className="bg-green-800  text-orange-500 p-10 w-5/6 h-fit"
      >
        <h2 className="text-center text-2xl font-mono   text-black mb-3">
          HTML
        </h2>
        <p>
          HTML, or Hypertext Markup Language, is the standard language used to
          structure content on the web. It allows developers to define elements
          like headings, paragraphs, images, and links, creating the framework
          of web pages. HTML tags such as <code>&lt;h1&gt;</code>,{" "}
          <code>&lt;p&gt;</code>, and <code>&lt;a&gt;</code> help organize
          information in a readable way for both users and browsers. Paired with
          CSS for styling and JavaScript for interactivity, HTML forms the basis
          of front-end development. Its simple yet powerful structure makes it
          essential for building everything from simple websites to complex
          applications, making it an indispensable tool for web developers.
        </p>
      </article>
      <article
        id="article2"
        className="bg-green-800  text-orange-500 p-10 w-5/6 h-fit"
      >
        <h2 className="text-center text-2xl font-mono   text-black mb-2">
          CSS
        </h2>
        <p>
          CSS, or Cascading Style Sheets, is a stylesheet language used to
          describe the presentation of a web page's content. It defines how HTML
          elements are displayed on screen, paper, or in other media. With CSS,
          developers can control the layout, colors, fonts, spacing, and
          positioning of elements. It allows for responsive designs that adapt
          to various screen sizes, enhancing user experience. By separating
          content (HTML) and design (CSS), websites become more maintainable and
          flexible. CSS, along with HTML and JavaScript, is a core technology
          for building modern, attractive, and interactive websites and
          applications.
        </p>
      </article>
      <article
        id="article3"
        className="bg-green-800  text-orange-500 p-10 w-5/6 h-fit"
      >
        <h2 className="text-center text-2xl font-mono   text-black mb-3">
          JavaScript
        </h2>
        <p>
          JavaScript is a versatile, high-level programming language used to add
          interactivity and dynamic behavior to web pages. It allows developers
          to manipulate HTML and CSS, enabling features such as form validation,
          animations, and event handling. JavaScript can be run on both the
          client-side (in the browser) and the server-side (using environments
          like Node.js). It plays a key role in creating responsive and
          interactive websites, and is an essential part of the modern web
          development stack. With its extensive libraries and frameworks like
          React, JavaScript continues to evolv
        </p>
      </article>
    </div>
  );
};

export default Articles;
