import Section1 from './Components/section1/Section1.jsx'
import Section2 from './Components/Section2/Section2.jsx'

const App = () => {

  const users = [
  {
    img:'https://plus.unsplash.com/premium_photo-1661630621969-6d9faac03f9f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8d29ya2luZyUyMHByb2Zlc3Npb25hbHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=1000',
    intro:'',
    color:'royalblue',
    tag:'Satisfied'
  },
  {
    img:'https://plus.unsplash.com/premium_photo-1661769159995-f3af0089875f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687',
    intro:'',
    color:'lightseagreen',
    tag:'Underserved'
  },
  {
    img:'https://plus.unsplash.com/premium_photo-1661756526615-5ee1e088c55b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHdvcmtpbmclMjBwcm9mZXNzaW9uYWwlMjBtZW58ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600',
    intro:'',
    color:'violet',
    tag:'Underbanked'
  },
  {
    img:'https://plus.unsplash.com/premium_photo-1736780100707-998ab5bbe3da?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1074',
    intro:'',
    color:'pink',
    tag:'Unbanked'
  },
  {
    img:'https://plus.unsplash.com/premium_photo-1661443801241-40b1f40a762c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170',
    intro:'',
    color:'black',
    tag:'Average'
  }

  ]
  return (
    <div>
      <Section1 users={users} />
      <Section2 />
    </div>
  )
}

export default App