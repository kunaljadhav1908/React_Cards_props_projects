import React from 'react'

import Card from './components/Card'


const App = () => {

  
    
const jobOpenings = [
  {
    id: 1,
    brandlogo: "https://cdn.simpleicons.org/google/4285F4",
    name: "Google",
    datePosted: "5 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$45 / hr",
    location: "Mumbai, India",
  },
  {
    id: 2,
    brandlogo: "https://cdn.simpleicons.org/amazon/FF9900",
    name: "Amazon",
    datePosted: "2 weeks ago",
    post: "Software Development Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$60 / hr",
    location: "Mumbai, India",
  },
  {
    id: 3,
    brandlogo: "https://cdn.simpleicons.org/microsoft/00A4EF",
    name: "Microsoft",
    datePosted: "3 days ago",
    post: "React Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$40 / hr",
    location: "Mumbai, India",
  },
  {
    id: 4,
    brandlogo: "https://cdn.simpleicons.org/apple/000000",
    name: "Apple",
    datePosted: "1 week ago",
    post: "UI/UX Designer",
    tag1: "Part Time",
    tag2: "Mid Level",
    pay: "$50 / hr",
    location: "Mumbai, India",
  },
  {
    id: 5,
    brandlogo: "https://cdn.simpleicons.org/meta/0866FF",
    name: "Meta",
    datePosted: "4 days ago",
    post: "Full Stack Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$55 / hr",
    location: "Mumbai, India",
  },
  {
    id: 6,
    brandlogo: "https://cdn.simpleicons.org/netflix/E50914",
    name: "Netflix",
    datePosted: "10 weeks ago",
    post: "Backend Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$70 / hr",
    location: "Mumbai, India",
  },
  {
    id: 7,
    brandlogo: "https://cdn.simpleicons.org/nvidia/76B900",
    name: "NVIDIA",
    datePosted: "2 days ago",
    post: "Python Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$48 / hr",
    location: "Mumbai, India",
  },
  {
    id: 8,
    brandlogo: "https://cdn.simpleicons.org/adobe/FF0000",
    name: "Adobe",
    datePosted: "6 days ago",
    post: "MERN Stack Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$45 / hr",
    location: "Mumbai, India",
  },
  {
    id: 9,
    brandlogo: "https://cdn.simpleicons.org/ibm/052FAD",
    name: "IBM",
    datePosted: "3 weeks ago",
    post: "Java Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$42 / hr",
    location: "Mumbai, India",
  },
  {
    id: 10,
    brandlogo: "https://cdn.simpleicons.org/salesforce/00A1E0",
    name: "Salesforce",
    datePosted: "1 month ago",
    post: "Cloud Software Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$65 / hr",
    location: "Mumbai, India",
  },
];
console.log(jobOpenings);

// export default jobOpenings;


    
    
    

  return (
    <div className='parent'>

       {jobOpenings.map(function(elem,idx){
        
        console.log(idx)

        return <div key={idx}>
          < Card  company={elem.name} post={elem.post} tag1={elem.tag1} pay={elem.pay} brandlogo={elem.brandlogo} tag2={elem.tag2} datePosted={elem.datePosted} />
        </div>
       })}
      
      
      
       {/* <Card />
       <User /> */}

       </div>

  )
}

export default App