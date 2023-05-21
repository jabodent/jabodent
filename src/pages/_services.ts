import { getCollection } from 'astro:content';
export const services = await getCollection("services");
export default services;

// ---
// <BaseLayout title="Our Services — Jabodent">
//   <h1>Our Services</h1> 
  
//   <p>
//     We offer a total of 13 different and distinct services ranging from being Dry Rock Consultants to Inclining Experiments.
    
//     This is the complete list of all the services we offer:
//   </p>

//   <ul>
//   {services.map(service => <li>{service.data.title}</li>)}
//   </ul>
// </BaseLayout>



