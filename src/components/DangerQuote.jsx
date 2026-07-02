import styled from "styled-components";

const Quote = styled.aside`
  border-left: 6px solid #d10b0b;
  margin-top: 1rem;
  padding: 1rem;
  background: linear-gradient(90deg, rgba(209, 11, 11, 0.25), rgba(17, 17, 17, 0.8));
  color: #fff;
  font-weight: 800;
  text-transform: uppercase;
`;

export function DangerQuote({ children }) {
  return <Quote>{children}</Quote>;
}
