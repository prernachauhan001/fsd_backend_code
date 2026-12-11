import {usestate} from 'react';

const App = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const documents = [
    {
      name: "FSD",
      file: "FSD-Node.pdf",
    },
    {
      name: "React",
      file: "React-Notes.pdf",
    },
    {
      name: "JavaScript",
      file: "JavaScript-Notes.pdf",
    },

  ];
}