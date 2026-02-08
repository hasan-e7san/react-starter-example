import { Input as InputField } from "izen-react-starter";

export default function UserForm() {
  return (
    <div className=" gap-4">
      <div className="col-md-12 col-lg-12 mb-2">
        <InputField
          title="Email"
          name="email" type="text"
          placeholder="email@email.com"
           />
      </div>
      <div className="col-md-12 col-lg-12">
        <InputField
          title="Password"
          name="password" type="password"
          placeholder="Password"
/>
      </div>
    </div>
  )
}