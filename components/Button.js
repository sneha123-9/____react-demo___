const Button = ({ imageUrl }) => {
  console.log("imageUrl received:", imageUrl);
  return (
    <button title="hello">
      <img src={imageUrl} alt="button" width="50" height="50" />
    </button>
  )
}

export default Button