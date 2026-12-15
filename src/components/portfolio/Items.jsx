import React from 'react'
import {FaArrowRight} from 'react-icons/fa'
import ShapeFour from '../../assets/portfolio/shape-4.webp'
import { motion } from 'framer-motion'

const MotionDiv = motion.div;

const Items = ({projectItems}) => {
  return (
    <>
    {projectItems.map((projectItem) => {
        const {
            id, img, srcSet, imageHeight, imageAlt, imageLabel, category,
            title, description, url, linkLabel,
        } = projectItem;
        return (
            <MotionDiv
              layout
              animate={{opacity:1, scale: 1}}
              initial={{opacity:0.8, scale: 0.6}}
              exit={{opacity:0.8, scale: 0.6}}
              transition={{duration: 0.3}}
              className="portfolio__items card card-two"
              style={{
                backgroundColor: 'var(--container-color)',
                zIndex: 1,
                position: 'relative'
              }}
              key={id}>
                <div className="portfolio__img-wrapper">
                    <img
                        src={img}
                        srcSet={srcSet}
                        sizes="(max-width: 576px) calc(100vw - 90px), (max-width: 992px) calc(50vw - 70px), min(27vw, 450px)"
                        width={440}
                        height={imageHeight}
                        alt={imageAlt ?? ''}
                        loading="lazy"
                        decoding="async"
                        className="portfolio__img"
                    />
                </div>
                
                {imageLabel && <p className="portfolio__media-note">{imageLabel}</p>}
                <span className="portfolio__category text-cs">{category}</span>
                <h3 className="portfolio__title">{title}</h3>
                <p className="portfolio__description">{description}</p>
                
                <a href={url ?? "#contact"} className="link">
                    {linkLabel ?? "Request More Details"}
                    <FaArrowRight className='link__icon'></FaArrowRight>
                </a>
                
                <img src={ShapeFour} alt="" loading="lazy" decoding="async" className="shape c__shape" />
            </MotionDiv>
        )
    })}
    </>
  )
}

export default Items