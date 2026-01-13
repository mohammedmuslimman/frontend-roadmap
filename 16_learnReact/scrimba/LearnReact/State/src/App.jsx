import { useState } from "react";
import ReactMarkdown from "react-markdown";

import Header from "./components/header";
import Main from "./components/main";
import Signup from "./components/form";
import Pad from "./components/pad";

import padData from "./pads";
const App = () => {
  const [pads, setPads] = useState(padData);
  const buttonElements = pads.map((pad) => (
    <Pad
      key={pad.id}
      toggle={toggle}
      id={pad.id}
      color={pad.color}
      on={pad.on}
    />
  ));
  function toggle(itemId) {
    setPads((prevPads) =>
      prevPads.map((item) => {
        return item.id === itemId ? { ...item, on: !item.on } : item;
      })
    );
  }
  const markdownContent = `
  # Header
  هذا هو قسم الرأس.
  
  ---
  
  ## Main
  هذا هو القسم الرئيسي.
  
  ---
  
  ## Sign Up
  ### انضم إلينا الآن!
  املأ النموذج أدناه لتسجيل حساب جديد.
  
  - **البريد الإلكتروني**
  - **كلمة المرور**
  ---
  
  ## Footer
  هذا هو قسم التذييل. يمكن أن يحتوي على معلومات التواصل، روابط مهمة، أو حقوق الملكية.
  `;

  return (
    <>
      <Header />
      <Main />
      <Signup />
      <footer>{buttonElements}</footer>
      <ReactMarkdown>{markdownContent}</ReactMarkdown>
    </>
  );
};

export default App;
