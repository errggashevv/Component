import './App.css'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import Main from './components/Main.jsx'


function App() {

  return (
    <>
      <Header/>
      <Main/>

      <h1>Trusted by 5,000+ Companies Worldwide</h1>
      <nav>
        <img src="./google.png" alt="" />
        <img src="./netflix.png" alt="" />
        <img src="./air.png" alt="" />
        <img src="./amazon.png" alt="" />
        <img src="./facebook.png" alt="" />
        <img src="./grab.png" alt="" />
      </nav>

      <h2>What is <b>Skilline?</b></h2>
      <p className='five'>Skilline is a platform that allows educators to create online classes whereby they can store the course materials online; manage assignments, quizzes and exams; monitor due dates; grade results and provide students with feedback all in one place.</p>


<div className="card">
  <div><h3>FOR INSTRUCTIONS</h3> <button>Start a class today</button></div>
  <div><h3>FOR STUDENTS </h3> <button className='btn'>Enter access code </button> </div>
</div>

<div className="box">
  <div>
    <h1>Everything you can do in a physical classroom, <b>you can do with Skilline</b></h1>
    <p>Skilline’s school management software helps traditional and online schools manage scheduling, attendance, payments and virtual classrooms all in one secure cloud-based system.</p>
    <a href="">Learn more</a>
  </div>
  <div>
    <img src="./group.png" alt="" />
  </div>
</div>

<h1>Our <b>Features</b></h1>

<div className="aa">
  <div>
    <h1 className='hh'> <b>Tools</b> For Teachers And Learners</h1>
    <p>Class has a dynamic set of teaching tools built to be deployed and used during class.
Teachers can handout assignments in real-time for students to complete and submit.</p>
  </div>
  <div>
    <img src="./group2.png" alt="" />
  </div>
</div>

<div className='seven'>
  <div>
  <img src="./group3.png" alt="" />
  </div>
  <div>
    <h1>Assessments, <b>Quizzes</b>, Tests</h1>
    <p>Easily launch live assignments, quizzes, and tests.
Student results are automatically entered in the online gradebook.</p>
  </div>
</div>

<div className="aaa">
  <div>
    <h1><b>Class Management</b> Tools for Educators</h1>
    <p>Class provides tools to help run and manage the class such as Class Roster, Attendance, and more. With the Gradebook, teachers can review and grade tests and quizzes in real-time.
</p>
  </div>
  <div>
    <img src="./groupp.png" alt="" />
  </div>
</div>

<div className="ww">
  <div>
    <img src="./gg.png" alt="" />
  </div>
  <div>
    <h1><b>One-on-One</b> Discussions</h1>
    <p>Teachers and teacher assistants can talk with students privately without leaving the Zoom environment.</p>
  </div>
</div>


<Footer></Footer>
    </>


  )
}

export default App

  
