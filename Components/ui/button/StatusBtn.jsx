/**
 * @createdBy Duka 2022/04/13
 */
import React from 'react'

export function GreenStatusBtn(props){
    const { text, onClick } = props

    return (
        <button  
                className={`min-w-[228px] border text-[18px] font-[500] rounded-[4px] border-[#81BBFF] py-[3px] px-[24px] text-[#81BBFF]`}
                onClick={onClick}
        >
                { text }
        </button>
    )   
}

export function GrayStatusBtn(props){
    const { text, onClick } = props

    return (
        <button  
                className={`min-w-[228px] border text-[18px] font-[500] rounded-[4px] border-[#7A7B7C] text-[#7A7B7C] py-[3px] px-[24px]`}
                onClick={onClick}
        >
                { text }
        </button>
    )   
}

export function BlueStatusBtn(props){
    const { text, onClick } = props

    return (
        <button  
                className={`min-w-[228px] border text-[18px] font-[500] rounded-[4px] border-[#81BBFF] py-[3px] px-[24px] text-[#81BBFF]`}
                onClick={onClick}
        >
                { text }
        </button>
    )   
}

export function RedStatusBtn(props){
    const { text, onClick } = props

    return (
        <button  
                className={`min-w-[228px] border text-[18px] font-[500] rounded-[4px] border-[#FB3873] py-[3px] px-[24px] text-[#FB3873]`}
                onClick={onClick}
        >
                { text }
        </button>
    )   
}

export function BlackStatusBtn(props){
    const { text, onClick } = props

    return (
        <button  
                className={`min-w-[228px] text-[18px] font-[500] rounded-[4px] bg-[#0D0D0D] text-[#7A7B7C] py-[3px] px-[24px]`}
                onClick={onClick}
        >
                { text }
        </button>
    )   
}