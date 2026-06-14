import AppleBasket from "./AppleBasket"
import Button from "./Button"
import './AppleCounter.css'
const AppleCounter = () => {
  return (
    <section>
        <AppleBasket appleCount={10} basketName="Basket 1" />
        <Button imageUrl="/left-arrow.svg" />
      <Button imageUrl="/right-arrow.svg" />
        <AppleBasket appleCount={0} basketName="Basket 2" />
    </section>
  )
}

export default AppleCounter