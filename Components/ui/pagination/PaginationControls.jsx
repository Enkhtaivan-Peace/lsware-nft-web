import {
    BsChevronDoubleRight,
    BsChevronRight,
    BsChevronDoubleLeft,
    BsChevronLeft
} from "react-icons/bs";
import { goTop } from "utils/scroll";

function PaginationBtn({ children, onClick }) {

    return (
        <div onClick={onClick}
            className="h-6 w-6 transition duration-300 cursor-pointer text-[#ABABAB] flex text-xs font-bold items-center justify-center">
            { children }
        </div>
    )
}

export function DoubleLeft({ toFirstPage }) {

    function onClick() {
        toFirstPage(0);
        goTop();
    }

    return (
        <PaginationBtn onClick={onClick} >
            <BsChevronDoubleLeft />
        </PaginationBtn>
    )
}


export function SingleLeft({ toPrevPage, current }) {

    function onClick() {
        if (current <= 0) {
            return;
        } else {
            toPrevPage(current - 1);
            goTop();
        }
    }

    return (
        <PaginationBtn onClick={onClick}>
            <BsChevronLeft />
        </PaginationBtn>
    )
}

export function SingleRight({ toNextPage, current , pages }) {

    function onClick() {
        if (current >= pages.length - 1) {
            return;
        } else {
            toNextPage(current + 1);
            goTop();
        }
    }

    return (
        <PaginationBtn onClick={onClick}>
            <BsChevronRight />
        </PaginationBtn>
    )
}

export function DoubleRight({ toLastPage, pages }) {

    function onClick() {
        toLastPage(pages.length - 1);
        goTop();
    }

    return (
        <PaginationBtn onClick={onClick}>
            <BsChevronDoubleRight />
        </PaginationBtn>
    )
}