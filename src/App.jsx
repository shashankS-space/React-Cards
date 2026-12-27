
import Cards from './components/Cards'

const App = () => {

  const jobs = [
    {
      id: 1,
      brandLogo: "https://cdn.simpleicons.org/google",
      name: "Google",
      datePosted: "5 days ago",
      post: "Frontend Developer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$35 / hr",
      location: "Mumbai, India",
    },
    {
      id: 2,
      brandLogo: "https://cdn.simpleicons.org/amazon",
      name: "Amazon",
      datePosted: "2 weeks ago",
      post: "Software Development Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$55 / hr",
      location: "Bangalore, India",
    },
    {
      id: 3,
      brandLogo: "https://cdn.simpleicons.org/meta",
      name: "Meta",
      datePosted: "3 days ago",
      post: "React Developer",
      tag1: "Part Time",
      tag2: "Junior Level",
      pay: "$40 / hr",
      location: "Hyderabad, India",
    },
    {
      id: 4,
      brandLogo: "https://cdn.simpleicons.org/apple",
      name: "Apple",
      datePosted: "1 week ago",
      post: "UI/UX Designer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$45 / hr",
      location: "Delhi, India",
    },
    {
      id: 5,
      brandLogo: "https://cdn.simpleicons.org/netflix",
      name: "Netflix",
      datePosted: "6 days ago",
      post: "Backend Developer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$65 / hr",
      location: "Remote",
    },
    {
      id: 6,
      brandLogo: "https://cdn.simpleicons.org/microsoft",
      name: "Microsoft",
      datePosted: "2 days ago",
      post: "Software Engineer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$38 / hr",
      location: "Pune, India",
    },
    {
      id: 7,
      brandLogo: "https://cdn.simpleicons.org/adobe",
      name: "Adobe",
      datePosted: "4 days ago",
      post: "Frontend Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$42 / hr",
      location: "Noida, India",
    },
    {
      id: 8,
      brandLogo: "https://cdn.simpleicons.org/spotify",
      name: "Spotify",
      datePosted: "1 week ago",
      post: "Product Designer",
      tag1: "Part Time",
      tag2: "Junior Level",
      pay: "$32 / hr",
      location: "Remote",
    },
    {
      id: 9,
      brandLogo: "https://cdn.simpleicons.org/oracle",
      name: "Oracle",
      datePosted: "3 weeks ago",
      post: "Java Developer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$50 / hr",
      location: "Chennai, India",
    },
    {
      id: 10,
      brandLogo: "https://cdn.simpleicons.org/nvidia",
      name: "NVIDIA",
      datePosted: "2 days ago",
      post: "AI/ML Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$60 / hr",
      location: "Bangalore, India",
    },
    {
      id: 11,
      brandLogo: "https://cdn.simpleicons.org/uber",
      name: "Uber",
      datePosted: "5 hours ago",
      post: "Full Stack Developer",
      tag1: "Contract",
      tag2: "Junior Level",
      pay: "$36 / hr",
      location: "Gurgaon, India",
    },
    {
      id: 12,
      brandLogo: "https://cdn.simpleicons.org/airbnb",
      name: "Airbnb",
      datePosted: "10 days ago",
      post: "Product Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$48 / hr",
      location: "Remote",
    },
  ];

  console.log(jobs);
  

  return (
    <div className="parent">
      {jobs.map((elem, id)=>{
        return <div key={id}>
          <Cards brandLogo={elem.brandLogo} name={elem.name} datePosted={elem.datePosted} post={elem.post} tag1={elem.tag1} tag2={elem.tag2} pay={elem.pay} location={elem.location}/>
        </div>;
      })}
    </div>
    
  )
}

export default App
