import Comments from './components/Comments';
import { useState } from 'react';
import './styles.css';
import useNode from './hooks/useNode';

const comments = {
  id: 1,
  items: [],
};

function App() {
  const { insertNode, editNode, deleteNode } = useNode();
  const [commentsData, setCommentsData] = useState(comments);

  const handleInsertNode = (folderId, item) => {
    const finalStructure = insertNode(commentsData, folderId, item);
    setCommentsData(finalStructure);
  };

  const handleEditNode = (folderId, value) => {
    const finalStructure = editNode(commentsData, folderId, value);
    setCommentsData(finalStructure);
  };

  const handleDeleteNode = (folderId) => {
    const finalStructure = deleteNode(commentsData, folderId);
    const temp = { ...finalStructure };
    setCommentsData(temp);
  };
  return (
    <div className="App">
      <Comments
        comment={commentsData}
        handleInsertNode={handleInsertNode}
        handleEditNode={handleEditNode}
        handleDeleteNode={handleDeleteNode}
      />
    </div>
  );
}

export default App;
