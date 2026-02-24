import { useEffect, useState } from "react";

type Product = {
  id: string;
  price: string;
  rating: string;
  title: string;
};
type Pagination = {
  currentPage: number;
  pageSize: number;
};
const pageSizes = [10, 20, 25, 50];

const PaginationDemo = () => {
  const [products, setProducts] = useState<{
    products: Product[];
    total: number;
  }>();

  const [loading, setLoading] = useState<boolean>();

  const [pagination, setPagination] = useState<Pagination>({
    currentPage: 1,
    pageSize: 10,
  });

  useEffect(() => {
    setLoading(true);
    fetch(
      `https://dummyjson.com/products?limit=${pagination.pageSize}&skip=${
        (pagination.currentPage - 1) * pagination.pageSize
      }`,
    )
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [pagination]);

  return (
    <div
      style={{
        padding: "20px",
        fontFamily: "system-ui, sans-serif",
        backgroundColor: "#f8f9fa",
        minHeight: "100vh",
      }}
    >

      {products && products.products.length > 0 ? (
        <>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              textAlign: "left",
              backgroundColor: "#fff",
              boxShadow: "0 0 10px rgba(0,0,0,0.1)",
              borderRadius: "8px",
              overflow: "hidden",
              marginBottom: "20px",
            }}
          >
            <thead style={{ backgroundColor: "#f5f5f5" }}>
              <tr>
                <th style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>
                  ID
                </th>
                <th style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>
                  Title
                </th>
                <th style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>
                  Price
                </th>
                <th style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>
                  Rating
                </th>
              </tr>
            </thead>
            <tbody>
              {products.products.map((product) => (
                <tr
                  key={product.id}
                  style={{
                    borderBottom: "1px solid #eee",
                    transition: "background 0.2s",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.backgroundColor = "#f9f9f9")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.backgroundColor = "")
                  }
                >
                  <td style={{ padding: "10px" }}>{product.id}</td>
                  <td style={{ padding: "10px" }}>{product.title}</td>
                  <td style={{ padding: "10px" }}>${product.price}</td>
                  <td style={{ padding: "10px" }}>{product.rating}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginTop: "10px",
            }}
          >
            <div>
              <label
                htmlFor="pageSize"
                style={{ marginRight: "8px", fontWeight: 500 }}
              >
                Page size:
              </label>
              <select
                id="pageSize"
                style={{
                  padding: "6px 10px",
                  borderRadius: "6px",
                  border: "1px solid #ccc",
                  cursor: "pointer",
                }}
                value={pagination.pageSize}
                onChange={(e) => {
                  setPagination({
                    pageSize: parseInt(e.target.value),
                    currentPage: 1,
                  });
                }}
              >
                {pageSizes.map((ps) => (
                  <option key={ps} value={ps}>
                    {ps}
                  </option>
                ))}
              </select>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <button
                style={{
                  padding: "8px 14px",
                  backgroundColor:
                    pagination.currentPage === 1 ? "#ccc" : "#007bff",
                  color: "#fff",
                  border: "none",
                  borderRadius: "6px",
                  cursor:
                    pagination.currentPage === 1 ? "not-allowed" : "pointer",
                  transition: "background 0.2s",
                }}
                disabled={pagination.currentPage === 1}
                onClick={() => {
                  setPagination({
                    currentPage: pagination.currentPage - 1,
                    pageSize: pagination.pageSize,
                  });
                }}
              >
                Previous
              </button>

              <span style={{ fontWeight: 500 }}>
                Page {pagination.currentPage} of{" "}
                {Math.ceil(products.total / pagination.pageSize)}
              </span>

              <button
                style={{
                  padding: "8px 14px",
                  backgroundColor:
                    pagination.currentPage ===
                    Math.ceil(products.total / pagination.pageSize)
                      ? "#ccc"
                      : "#007bff",
                  color: "#fff",
                  border: "none",
                  borderRadius: "6px",
                  cursor:
                    pagination.currentPage ===
                    Math.ceil(products.total / pagination.pageSize)
                      ? "not-allowed"
                      : "pointer",
                  transition: "background 0.2s",
                }}
                disabled={
                  pagination.currentPage ===
                  Math.ceil(products.total / pagination.pageSize)
                }
                onClick={() => {
                  setPagination({
                    currentPage: pagination.currentPage + 1,
                    pageSize: pagination.pageSize,
                  });
                }}
              >
                Next
              </button>
            </div>
          </div>
        </>
      ) : (
        !loading && <p style={{ textAlign: "center" }}>No Data Found</p>
      )}
    </div>
  );
};

export default PaginationDemo;
