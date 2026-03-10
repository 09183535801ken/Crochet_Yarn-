import bodyFlowerImage from './assets/flowermerge.png'

export default function Home() {
  return (
    <main className="main-content">
      <div className="content-wrapper">
        <div className="text-content">
          <h1 className="main-heading">
            <span className="heading-line-1">Handmade Blooms,</span>
            <span className="heading-line-2">Endless Love</span>
          </h1>
          <p className="description">
            Welcome to Crochet Yarn where every flower bouquet is handmade with love and creativity.
          </p>
          <button className="cta-button">Discover Now!!</button>
        </div>
        <div className="image-content">
          <img
            src={bodyFlowerImage}
            alt="Crochet flower bouquet"
            className="bouquet-image"
          />
        </div>
      </div>
    </main>
  )
}

