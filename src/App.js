import Header from './components/Header';
import Footer from './components/Footer';

import Homescreen from './screens/Homescreen';
import DetailScreen from './screens/DetailScreen';
import ProjectCreateScreen from './screens/ProjectCreateScreen';
import TaskCreateScreen from './screens/TaskCreateScreen';

import { Container } from 'react-bootstrap';
import { BrowserRouter as Router, Route, Routes} from 'react-router-dom';

function App() {
  return (
    <Router>
      <Header />
        <main className='py-3'>
          <Container>
            <Routes>
              <Route path='/' element={<Homescreen />} />
              <Route path='/projects/:id' element={<DetailScreen />} />
              <Route path='/projects/create/' element={<ProjectCreateScreen />} />
              <Route path='/projects/:id/task/create' element={<TaskCreateScreen />} />
            </Routes>
          </Container>
        </main>
      <Footer />
    </Router>
  );
}

export default App;
