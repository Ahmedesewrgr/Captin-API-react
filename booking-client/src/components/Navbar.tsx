
import React, {  useState } from 'react';
import { Navbar, Nav, Container, Form, FormControl, Button, Image } from 'react-bootstrap';
const CustomNavbar: React.FC = () => {
  
const [showSearch, setShowSearch] = useState(false);


  return (
    <Navbar expand="lg" bg="light" className="px-3">
      <Container fluid className="d-flex justify-content-between align-items-center">

     
        <div className="d-flex align-items-center gap-3">
          <Navbar.Brand href="/">
            <Image src="/logo.png" alt="Logo" width={40} height={40} />
          </Navbar.Brand>
         {showSearch&& <Form className="d-flex">
            <FormControl type="search" placeholder="ابحث هنا..." className="me-2" />
          
          </Form>} 
           <Button   onClick={() => setShowSearch(!showSearch)}
 variant="outline-success">بحث</Button>
        </div>

       
        <Nav className="d-flex justify-content-center flex-grow-1 gap-5">
          <Nav.Link href="/home">الرئيسية</Nav.Link>
          <Nav.Link href="/bookings">الحجوزات</Nav.Link>
          <Nav.Link href="/booking">انشاء حجز</Nav.Link>
          <Nav.Link href="/notifications">الإشعارات</Nav.Link>
        </Nav>

      
      
   <Navbar.Brand href="/user-profile">
            <Image src="/user-profile" alt="" width={40} height={40} />
          </Navbar.Brand>

      </Container>
    </Navbar>
  );
};

export default CustomNavbar;