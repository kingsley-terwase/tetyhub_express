// @ts-nocheck
import { useNavigate } from "react-router-dom";
import { ReturnsListPage } from "@/pages/orders";

export default function ReturnsSection() {
  const navigate = useNavigate();
  return <ReturnsListPage embedded detailPath={(id) => `/account/returns/${id}`} ordersPath="/account?section=orders" navigate={navigate} />;
}
