"use client";

import { useEffect, useState } from "react";

const FooterHtml = () => {
  const [html, setHtml] = useState("");

  useEffect(() => {
    fetch("/assets/footer.html")
      .then((res) => res.text())
      .then((data) => setHtml(data))
      .catch((err) => console.error("Footer HTML load failed:", err));
  }, []);

  return <div dangerouslySetInnerHTML={{ __html: html }} />;
};

export default FooterHtml;




