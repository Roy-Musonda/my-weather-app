import { useState, useEffect } from 'react'

const DateTime = ({ offsetSeconds=7200 }) => {
    let utcOffset = Number(offsetSeconds || 0) || 0
    
    const [formattedTime, setFormattedTime] = useState([])
    const [dateSections, setDateSections] = useState({})

    
    const updateTime = () => {
        const date = new Date();
        const localTimestamp = new Date(date.getTime() + utcOffset * 1000);
        console.log(localTimestamp)

        const options = {
            year: 'numeric',
            month: 'short',
            weekday: 'long',
            day: 'numeric',
            hour: 'numeric',
            minute: '2-digit',
            hour12: true,
            timeZone: 'UTC'
        } 
        return new Intl.DateTimeFormat('en-US', options).formatToParts(localTimestamp)
    }
    console.log(updateTime())

    // This useEffect instance gets the necessary parts of the formatted date array
    useEffect(() => {
        const updateDateSections = () => {
            const extractedDateSections = {
                weekday: formattedTime[0].value,
                month: formattedTime[2].value,
                day: formattedTime[4].value,
                year: formattedTime[6].value,
                hour: formattedTime[8].value,
                minute: formattedTime[10].value,
                dayPeriod: formattedTime[12].value
            }
            setDateSections(extractedDateSections)
        }
        if (formattedTime.length > 0) updateDateSections()
    }, [formattedTime])

    // Update Time every 20 seconds
    useEffect(() => {
        setFormattedTime(updateTime())
        const updateTimeInterval = setInterval(() => {
            setFormattedTime(updateTime())
        }, 20000)

        return () => {
            clearInterval(updateTimeInterval)
        }
    }, [utcOffset])

  return (
    <div className='text-white'>
        {Object.keys(dateSections).length > 0 && (
            <>
                <p>{dateSections.hour}:{dateSections.minute} {dateSections.dayPeriod}</p>
                <p>{dateSections.day} {dateSections.month} {dateSections.year}</p>
                <p>{dateSections.weekday}</p>
            </>
        )}      
    </div>
  )
}

export default DateTime