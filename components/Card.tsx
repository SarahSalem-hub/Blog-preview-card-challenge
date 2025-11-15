import React from "react";
import {
  AuthorDiv,
  AuthorPic,
  CardDiv,
  CardDivShadow,
  CardImg,
  CardWrapper,
  Details,
  LayoutDiv,
  Tag,
} from "./card.styled";
import cardImage from "../public/assets/images/illustration-article.svg";
import { colors } from "@/styles/colors";
import Image from "next/image";
import authorPic from "../public/assets/images/image-avatar.webp";

const Card = () => {
  const tag = "Learning";
  const date = " Published 21 Dec 2023";
  const title = "HTML & CSS foundations";
  const paragraph =
    "These languages are the backbone of every website, defining structure, content, and presentation.";
  const authorName = "Greg Hooper";

  return (
    <LayoutDiv>
      <CardWrapper>
        <CardDivShadow />
        <CardDiv>
          <CardImg>
            <Image src={cardImage} alt="cardImage" />
          </CardImg>
          <Tag>{tag}</Tag>
          <Details size={15} color={colors.netural.black} weight={500}>
            {date}
          </Details>
          <Details size={22} color={colors.netural.black} weight={800}>
            {title}
          </Details>
          <Details size={16} color={colors.netural.grey} >
            {paragraph}
          </Details>

          <AuthorDiv>
            <AuthorPic src={authorPic} alt="author" />
            <Details size={14} color={colors.netural.black} weight={800}>
              {authorName}
            </Details>
          </AuthorDiv>
        </CardDiv>
      </CardWrapper>
    </LayoutDiv>
  );
};

export default Card;
