import { View, Text, FlatList , StyleSheet, Alert} from 'react-native';
import { useState , useEffect } from 'react';
import React from 'react'

import Ionicons from '@react-native-vector-icons/ionicons';

import { TouchableHighlight } from 'react-native';

import EditEmployeeModal from './EditEmployeeModal'
import DeleteEmployeeModal from './DeleteEmployeeModal'

const EmployeeList = ({refresh, departmentFilter}) => {
    const [openEditModal, setOpenEditModal] = useState(false)
    const [openDeleteModal, setOpenDeleteModal] = useState(false)
  
    const [selectedEmployee, setSelectedEmployee] = useState(null)
    const [ reRender, setRerender ] = useState(false) 

    const [employeeList, setEmployeeList] = useState([])

    async function getAllEmployees() {
      const data = await fetch('http://localhost:3000/api/employees')
      const employees = await data.json();
      setEmployeeList(employees); 
    }

    async function getFilteredDepartment() {
      const data = await fetch(`http://localhost:3000/api/departments/${departmentFilter}/employees`)
      const employees = await data.json();
      setEmployeeList(employees); 
    }

    useEffect(()=> {
        if(departmentFilter !== 0){
          getFilteredDepartment()
          return
        }
        getAllEmployees();
    }, [refresh, departmentFilter,reRender])

    return (
         <View style={styles.container}>
            <FlatList
                data={employeeList}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                <View style={styles.parentCard}>
                    <View style={styles.childCard}>  
                      <Text style={styles.name}>{item.name}</Text>
                      <Text style={styles.email}>{item.email}</Text>
                      <Text style={styles.department}>Department: {item.department_name}</Text>
                    </View>

                    <View style={{flex: 1,alignItems:'flex-end', gap: 5}}>
                      <TouchableHighlight 
                        underlayColor={'#5272ffb5'}
                        onPress={() => { 
                          setOpenEditModal(true)
                          setSelectedEmployee(item)
                        }}    
                        style={[styles.childButton, {paddingLeft: 3}]}
                      >
                        <Ionicons name="create-outline" size={20} />
                      </TouchableHighlight>
                      <TouchableHighlight 
                        underlayColor={'#5272ffb5'}
                        onPress={() => { 
                          setOpenDeleteModal(true)
                          setSelectedEmployee(item)
                        }}   
                        style={styles.childButton}
                      >
                        <Ionicons name="trash-outline" size={20} />
                      </TouchableHighlight>

                    </View>
                </View>
                )}
            />

            <EditEmployeeModal 
              isOpen={openEditModal}
              onClose={() => {
                setOpenEditModal(false)
                setRerender(!reRender)
              }}
              employee={selectedEmployee}
            />

            <DeleteEmployeeModal
              isOpen={openDeleteModal}
              onClose={()=> {
                setOpenDeleteModal(false)
                setRerender(!reRender)
              }}
              employee={selectedEmployee}
            />
        </View>
    )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f9f9f9',
  },
  parentCard: {
    padding: 12,
    marginBottom: 12,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
    flexDirection: 'row'
  },
  childCard: {
    flex: 5
  },

  childButton: {
    backgroundColor: '#5272ffff',
    padding: 1,
    borderRadius: 3,
    alignItems: 'center',
    justifyContent: 'center',
    width: 30,
    height: 30,
  },  

  name: { fontSize: 18, fontWeight: 'bold' },
  email: { fontSize: 14, color: '#555' },
  department: { fontSize: 12, color: '#999' },
});

export default EmployeeList