// EditPage.jsx
import React, { useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { toJpeg } from 'html-to-image';
import Text from '../components/Text';
import '../Edit.css';

const EditPage = () => {
  const [params] = useSearchParams();
  const memeRef = useRef(null);
  const [texts, setTexts] = useState([]);

  const addText = () => {
    setTexts(prev => [...prev, { id: Date.now(), content: 'New editable text' }]);
  };

  const handleSave = () => {
    if (!memeRef.current) return;
    toJpeg(memeRef.current, { quality: 0.95 })
      .then(url => {
        const link = document.createElement('a');
        link.download = 'meme.jpeg';
        link.href = url;
        link.click();
      })
      .catch(err => console.error('Export failed', err));
  };

  return (
    <div className="page-wrapper">
      <div className="meme-container" ref={memeRef}>
        <img src={params.get('url')} width="350px" alt="meme" />
        {texts.map(item => (
          <Text key={item.id} initial={item.content} />
        ))}
      </div>

      <div className="button-group">
        <button onClick={addText}>Add Text</button>
        <button className="save" onClick={handleSave}>Save as JPEG</button>
      </div>
    </div>
  );
};

export default EditPage;
