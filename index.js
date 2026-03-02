const Notification = props => {
  const {className, imgUrl, message} = props
  const containerClassName = `notification-container ${className}`
  return (
    <div className={containerClassName}>
      <img src={imgUrl} className='logo' />
      <p className='message'>{message}</p>
    </div>
  )
}

const element = (
  <div className='notifications-app-container'>
    <h1 className='title'>Notifications</h1>
    <div className='notifications-container'>
      <Notification
        className='primary-bg-color'
        imgUrl='https://assets.ccbp.in/frontend/react-js/primary-icon-img.png'
        message='Information Message'
      />
      <Notification
        className='success-bg-color'
        imgUrl='https://assets.ccbp.in/frontend/react-js/success-icon-img.png'
        message='Success Message'
      />
      <Notification
        className='warning-bg-color'
        imgUrl='https://assets.ccbp.in/frontend/react-js/warning-icon-img.png'
        message='Warning Message'
      />
      <Notification
        className='danger-bg-color'
        imgUrl='https://assets.ccbp.in/frontend/react-js/danger-icon-img.png'
        message='Danger Message'
      />
    </div>
  </div>
)

ReactDOM.render(element, document.getElementById('root'))
