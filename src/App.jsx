import { useEffect,useState } from 'react'



function App() {
  const[user,setUser]=useState(null);
  const[loading,setLoading]=useState(true);

  useEffect(()=>{
    const fetchUser=async ()=>{
      try {
        const response=await fetch(
          "https://api.freeapi.app/api/v1/public/randomusers/user/random"
        );
        const result=await response.json();

        setUser(result.data);
        setLoading(false);
      }
      catch(error){
        console.log(error);
        setLoading(false);
      }
    };
    fetchUser();
  },[]);
  if (loading) return <h2>Loading...</h2>;

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Random User Profile</h1>

      {user && (
        <div style={styles.card}>
          <img
            src={user.picture.large}
            alt="user"
            style={styles.image}
          />
          <h2>
            {user.name.first} {user.name.last}
          </h2>
          <p>{user.email}</p>
          <p>{user.phone}</p>
          <p>
            {user.location.city}, {user.location.country}
          </p>
        </div>
      )}
    </div>
  );
}
const styles = {
  card: {
    border: "1px solid #ddd",
    borderRadius: "10px",
    padding: "20px",
    width: "300px",
    margin: "20px auto",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
  },
  image: {
    borderRadius: "50%",
    width: "120px",
  },
};

//export default App;

export default App
