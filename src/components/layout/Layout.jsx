import Sidebar from './Sidebar'
import Header from './Header'

export default function Layout({ children, title }) {
  return (
    <div className="app-container">
      <Sidebar />
      <div className="main-content">
        <Header title={title} />
        <main className="content">
          <h1 className="content-title">{title}</h1>
          {children}
        </main>
      </div>
    </div>
  )
}
