import React, { useState } from 'react'
import List from './List'
import Items from './Items'
import { projects } from '../../Data'
import './portfolio.css'
import { AnimatePresence } from 'framer-motion'

const categories = [...new Set(projects.map(({ category }) => category))];
const allNavList = [
    'all',
    ...categories.filter((category) => category !== 'Research'),
    ...categories.filter((category) => category === 'Research'),
];

const Portfolio = () => {
    const [projectItems, setMenuItems] = useState(projects);
    const [navList] = useState(allNavList);

    const filterItems= (category) => {
        if(category === 'all'){
            setMenuItems(projects);
            return;
        }
        const newProjectItems = projects.filter((item) => item.category === category);

        setMenuItems(newProjectItems);
    }

  return (
    <section className='portfolio section' id='work'>
        <h2 className="section__title text-cs">Projects</h2>
        <p className="section__subtitle">
            Talent <span>Cases</span>
        </p>

        <List list={navList} filterItems={filterItems}/>

        <div className="portfolio__container container grid">
            <AnimatePresence initial={false}>
                <Items projectItems={projectItems}/>
            </AnimatePresence>
        </div>
    </section>
  )
}

export default Portfolio