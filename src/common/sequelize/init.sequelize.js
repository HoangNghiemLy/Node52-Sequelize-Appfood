import {Sequelize} from 'sequelize'
import initModels from '../../models/init-models.js'

export const sequelize = new Sequelize("mysql://root:1234@localhost:3307/db_app_restaurant")

const models = initModels(sequelize)

sequelize.authenticate().then(
    () => {
        console.log('Connection has been established successfully.')
    }
).catch(
    () => {
        console.error('Unable to connect to the database:', error)
    }
)

export default models