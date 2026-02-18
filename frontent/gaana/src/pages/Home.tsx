import AlbumCard from "../components/AlbumCard";
import Layout from "../components/Layout"
import SongCard from "../components/SongCard";
import { useSongData } from "../context/SongContext"

const Home = () => {
  const {albums,songs}=useSongData();
  return (
    <div>
        <Layout>
          <div>
            <div>featured Charts</div>
            <div>{
              albums?.map((e,i)=>{
                return<AlbumCard key={i} image={e.thumbnail} name={e.name} description={e.description} id={e.id}/>
              })}
            </div>
          </div>
           <div>
            <div>featured Songs</div>
            <div>{
              songs?.map((e,i)=>{
                return<SongCard key={i} image={e.thumbnail} name={e.title} description={e.description} id={e.id}/>
              })}
            </div>
          </div>
         
        </Layout>
    </div>
  )
}

export default Home