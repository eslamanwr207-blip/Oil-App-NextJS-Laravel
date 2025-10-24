"use client";

import { Nav, Navbar, NavDropdown, Container } from "react-bootstrap";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";

export default function NavBar() {
  const { t, i18n } = useTranslation();
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/login");
  };

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    // يمكنك تفعيل السطر التالي إذا أردت أن يتغير الاتجاه
    // document.dir = lng === 'ar' ? 'rtl' : 'ltr';
  };

  return (
    <Navbar expand="lg" bg="white" className="shadow-sm p-3">
      <Container>
        <Navbar.Brand as={Link} href="/">
          FM delivery
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarNav" />
        <Navbar.Collapse id="navbarNav">
          <Nav className="ms-auto">
            <Nav.Link as={Link} href="/">
              {t("home")}
            </Nav.Link>
            <Nav.Link as={Link} href="/categories">
              {t("categories")}
            </Nav.Link>
            <Nav.Link as={Link} href="/products">
              {t("products")}
            </Nav.Link>
            <Nav.Link as={Link} href="/about_us">
              {t("about")}
            </Nav.Link>

            <NavDropdown title={t("language")} id="navbarDropdown">
              <NavDropdown.Item onClick={() => changeLanguage("en")}>
                English
              </NavDropdown.Item>
              <NavDropdown.Item onClick={() => changeLanguage("ar")}>
                العربية
              </NavDropdown.Item>
            </NavDropdown>

            <Nav.Link as={Link} href="/cart">
              <i className="bi bi-cart"></i>
            </Nav.Link>

            <Nav.Link href="#" onClick={handleLogout}>
              {t("logout")}
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
