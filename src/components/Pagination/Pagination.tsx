import { ChevronLeft, ChevronRight } from "lucide-react";
import CustomButton from "../CustomButton/CustomButton";
import { Wrapper } from "./Pagination.styles";

interface PaginationProps {
  currentPage: number;
  lastPage: number;
  onPageChange: (page: number) => void;
}

function Pagination({ currentPage, lastPage, onPageChange }: PaginationProps) {
  if (lastPage <= 1) return null;

  return (
    <Wrapper>
      <CustomButton
        variant="outline"
        size="sm"
        fullWidth={false}
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        aria-label="Previous page"
      >
        <ChevronLeft size={16} />
      </CustomButton>

      {Array.from({ length: lastPage }, (_, i) => i + 1).map((page) => (
        <CustomButton
          key={page}
          variant="outline"
          size="sm"
          fullWidth={false}
          active={page === currentPage}
          onClick={() => onPageChange(page)}
        >
          {page}
        </CustomButton>
      ))}

      <CustomButton
        variant="outline"
        size="sm"
        fullWidth={false}
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === lastPage}
        aria-label="Next page"
      >
        <ChevronRight size={16} />
      </CustomButton>
    </Wrapper>
  );
}

export default Pagination;