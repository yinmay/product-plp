import { Alert, Button } from "@mui/material";
export function ListingStatus({ retry }: { retry?: () => void }) {
  return retry ? (
    <Alert severity="error" action={<Button onClick={retry}>Retry</Button>}>
      Unable to load products.
    </Alert>
  ) : (
    <p
      role="status"
      className="rounded-xl border border-line bg-white p-8 text-center"
    >
      No products found.
    </p>
  );
}
