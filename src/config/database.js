import { Sequelize } from 'sequelize';
const sequelize = new Sequelize(
'cursos_db',
'cristian',
'',
{
host: 'localhost',
dialect: 'mysql',
logging: false
}
);
export default sequelize;