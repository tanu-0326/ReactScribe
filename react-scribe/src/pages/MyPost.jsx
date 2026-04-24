import React from "react";
import { useSelector } from "react-redux";
import { Container, Card, InfiniteScroll } from "../components";
import { Query } from "appwrite";

function MyPost() {
  const userData = useSelector((state) => state.auth.userData);

  return (
     <div className="py-8 ease-in-out">
    
                <Container >
                    
                <h1 className="text-3xl font-semibold text-center mx-auto">Posts by {userData.name}</h1>
                 <p className="text-sm text-slate-500 text-center mt-2 max-w-lg mx-auto">
                   Building Community. You Write. We Share. 
                </p>
                <InfiniteScroll id={userData.$id} />
    
                </Container>
            </div>
  );
}

export default MyPost;
