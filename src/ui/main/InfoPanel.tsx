import { useState, useEffect } from 'react'
import { Pie } from '@ant-design/charts'
import './InfoPanel.css'

type Options = 'country' | 'city'

interface User {
    address: {
        city: string;
        country: string;
    };
}

export function InfoPanel() {
    const [users, setUsers] = useState<User[]>([])
    const [option, setOption] = useState<Options>('country')

    useEffect(() => {
        const fetchUsers = async () => {
            const request = await fetch('https://dummyjson.com/users/')
            const res = await request.json()
            setUsers(res.users)
        }

        fetchUsers()
    }, [])

    const counts: { [key: string]: number } = {}
    for (const user of users) {
        const key = option === 'country' ? user.address.country : user.address.city

        if (counts[key]) {
            counts[key]++
        } else {
            counts[key] = 1
        }
    }

    const chartData = Object.entries(counts).map(([type, value]) => ({ type, value }))

    return (
        <>
            <h1>
                Info
            </h1>

            <div className="info-panel">
            <div className="info-toggle">
                <button className={option === 'country' ? 'active' : ''}
                    onClick={() => setOption('country')}>Country
                </button>
                <button className={option === 'city' ? 'active' : ''}
                    onClick={() => setOption('city')}>City
                </button>
            </div>
            <div className="info-chart">
                <Pie
                    data={chartData}
                    angleField="value"
                    colorField="type"
                    label={false}
                    tooltip={{ title: 'type', items: [{ channel: 'y', valueFormatter: (v: number) => `${v} users` }] }}
                    legend={{ color: { position: 'right', itemLabelFill: '#e0def4' } }}
                    style={{ height: 360 }}
                />
            </div>
        </div>
        </>
    )
}
