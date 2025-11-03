import React from 'react';
import './Home.css'

interface HomeProps {
  title: string
}
const Home: React.FC<HomeProps> = ({title}) => {
  return(
    <div>
      <h1>{title}</h1>
    </div>
  );
}
export default Home
