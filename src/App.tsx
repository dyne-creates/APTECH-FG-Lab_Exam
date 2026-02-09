import './App.css'
import MemberCard from './MemberCard'

function App() {

  return (
    <>
      <Header />
      <section>
        <MemberCard
          name='Dwayne Hinnong'
          course='BS in Information Technology'
          status='Active'
          email='toan@gmail.com'
          phone='09153421314'
          activities={['Orientation', 'Workshop', 'Seminar']}
        />
        <MemberCard
          name='Lebron Fajardo'
          course='BS in Computer Science'
          status='Active'
          email='lebron@gmail.com'
          phone='09113122316'
          activities={['Club Meeting', 'Volunteer', 'Leadership Training']}
        />
        <MemberCard
          name='Kobe Aguilar'
          course='BS in Nursing'
          status='Inactive'
          email='kobe@gmail.com'
          phone='09152451819'
          activities={['Social Event', 'Fundraiser', 'Project Planning']}
        />
      </section>
    </>
  )
}

function Header() {
  return (
    <>
      <header>
        <h1>University Club Member Dashboard</h1>
      </header>
    </>
  )
}
export default App

// const members = [
//   {
//     name= 'Dwayne Hinnong'
//     course='BS in Information Technology'
//     status='Active'
//     email='toan@gmail.com'
//     phone='09153421314'
//     activities=['Orientation', 'Workshop', 'Seminar']
//   },
//   {
//     name='Jenifer Santos'
//     course='BS in Computer Science'
//     status='Active'
//     email='santos@gmail.com'
//     phone='09113122316'
//     activities=['Club Meeting', 'Volunteer', 'Leadership Training']
//   },
//   {
//     name='Lebron James'
//     course='BS in Nursing'
//     status='Inactive'
//     email='lebron@gmail.com'
//     phone='09152451819'
//     activities={['Social Event', 'Fundraiser', 'Project Planning']}
//   }
// ]

// {members.map((member, index) => (
//   <MemberCard 
//     key={index}
//     name={member.name}
//     course={member.course}
//     status={member.status}
//     email={member.email}
//     phone={member.phone}
//     activities={member.activities}
//   />
// ))}
