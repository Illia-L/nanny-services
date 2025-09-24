import Button from "./ui/Button"

function UserWidget() {
  
  return (
    <div className="flex gap-2">
      <Button variant="outline" className="w-31">Log In</Button>
      
      <Button className="w-42">Registration</Button>
    </div>
  )
}

export default UserWidget
