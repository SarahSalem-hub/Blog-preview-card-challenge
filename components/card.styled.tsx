import styled from "@emotion/styled";
import Image from "next/image";
import { colors } from "../styles/colors";


type DetailsProps = {
    size : number,
    color: string,
    weight?: number,
    type?: string
}

export const LayoutDiv = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    max-width: 1440px;
    height: 100vh;
    background-color: ${colors.primary.yellow} ;
`
export const Tag = styled.div`
    background-color: ${colors.primary.yellow};
    padding: 5px 10px;
    color: ${colors.netural.black};
    font-weight: 800;
    font-size: 15px;
    border-radius: 5px;
    width: fit-content;
`
export const Details = styled.div<DetailsProps>
(
    {
        lineHeight: "24px",
    },
    props => ({ 
        fontSize: props.size,
        color : props.color,
        fontWeight: props.weight,
     })
     
)
   

export const CardWrapper = styled.div`
 /* max-width: min-content; */
 /* max-height: min-content; */
    /* background-color: red; */
    position: relative;
    margin-inline: 30px ;
`


export const CardDiv = styled.div`
    width: 336px;
    /* min-width: fit-content; */
    /* min-width: 100%; */
    /* height: 400px; */
   
    border-radius: 20px;
    border: 1px solid ${colors.netural.black};
    background-color: ${colors.netural.white} ;
    padding: 20px;
    display: flex;
    flex-direction: column;
    gap: 14px;
    position: relative;
    z-index: 1;
    cursor: pointer;
    right: 0px;
    bottom: 0px;
    transition: all 0.2s linear;
    transition-property: right, bottom;
    :hover{
        position: relative;
        right: 6px;
        bottom: 6px;

       
         ${Details}:nth-child(4){
            /* &:nth-child(2){ */
                color: ${colors.primary.yellow};
                
            /* } */
            
        }
        
    }
    
    
`

export const CardDivShadow = styled.div`
    width: 100%;
    height: 100%;
    position: absolute;
    border-radius: 20px;
    left: 7px;
    top: 7px;
    z-index: 0;
    background-color: black;
`

export const CardImg = styled.div`
    display: flex;
    align-items: center;
        /* background-color: red; */
        img{
           
            object-fit: cover;
            width: 100%;
            /* height: 100%; */
        border-radius: 20px;
        /* object-position: left bottom; */
        }
     
`



export const AuthorDiv = styled.div`
    display: flex;
    justify-content: start;
    align-items: center;
    gap: 10px;
    height: min-content;
    /* background-color: red; */
`

export const AuthorPic = styled(Image)`
    width: 35px;
    height: 35px;
`