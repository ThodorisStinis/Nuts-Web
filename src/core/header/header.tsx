import { Link } from "react-router-dom";
import { headerButtons, rightHeaderButtons } from "./header.config";
import useAuth from "../../shared/auth-type/useAuth";

type HeaderProps = {
  sectionName: string;
};

function Header({ sectionName }: HeaderProps) {
  const { setCategoryChoice, setHeaderChoice } = useAuth();

  return (
    <>
      <nav className="header-nav-container">
        <div className="headers-area">
          <div className="header-first-area">
            <ul className="header-list">
              {headerButtons.map((headButs) => (
                <li key={headButs.id} className="header-item">
                  <Link className={headButs.id} to={headButs.navigateUrl ?? ""}>
                    {headButs.title}
                  </Link>

                  {headButs.children && headButs.children.length > 0 && (
                    <div className="dropdown-menu">
                      {headButs.children.map((subButs) => (
                        <div key={subButs.id} className={subButs.id}>
                          <p className="label">{subButs.title}</p>
                          <ul>
                            {subButs.children?.map((innerSubBut) => (
                              <li
                                key={innerSubBut.id}
                                className={innerSubBut.id}
                              >
                                <Link
                                  to={innerSubBut.navigateUrl ?? ""}
                                  onClick={() =>
                                    console.log(
                                      setCategoryChoice(innerSubBut.id),
                                      setHeaderChoice(innerSubBut.title),
                                    )
                                  }
                                >
                                  {innerSubBut.title}
                                </Link>
                                <hr />
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="header-second-area">
            {rightHeaderButtons.map((btn) => (
              <ul key={btn.id} className="right-header-button">
                <Link to={btn.navigateUrl ?? ""}>{btn.title}</Link>
              </ul>
            ))}
          </div>
        </div>
        <div className="sectionName-label ">
          <h1>{sectionName}</h1>
        </div>
      </nav>
      <div className="top-left-label-container line-after">{sectionName}</div>
    </>
  );
}

export default Header;
