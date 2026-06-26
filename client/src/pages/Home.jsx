import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Home(){

return(

<>

<Navbar/>

<section className="text-center py-20">

<h1 className="text-5xl font-bold mb-5">
Improve Your Resume Instantly
</h1>

<p className="text-xl text-gray-600 mb-10">
Upload your resume and get instant ATS feedback.
</p>

<a
href="/register"
className="bg-blue-600 text-white px-8 py-3 rounded"
>
Get Started
</a>

</section>

<Footer/>

</>

)

}

export default Home;