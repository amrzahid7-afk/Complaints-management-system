import MyButton from "../../Components/MyButton";
import MyInput from "../../Components/MyInput";

export default function Register() {
  return (
    <div className="container-scroller">
      <div className="container-fluid page-body-wrapper full-page-wrapper">
        <div className="content-wrapper d-flex align-items-center auth px-0">
          <div className="row w-100 mx-0">
            <div className="mx-auto col-lg-4">
              <div className="auth-form-light text-left py-5 px-4 px-sm-5">
                <div className=".brand-logo">Logo(img)</div>
                <h4>New here?</h4>
                <h6>Signing up is easy. It only takes a few steps</h6>
                <form className="pt-3">
                  <MyInput type="email" placeholder="UserName" />
                  <MyInput type="password" placeholder="Password" />
                  <MyInput type="password" placeholder="Re Password" />
                  <MyButton name="Sign Up" />
                  <div className="text-center mt-4 font-weight-light">
                    Already have an account?
                    <a href="Login" className="text-primary">
                      Login
                    </a>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
