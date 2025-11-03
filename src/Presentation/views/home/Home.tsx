import React, {useState} from 'react'
import { useNavigation } from '@react-navigation/native';
import { StyleSheet, Image, View, Text, TextInput, ToastAndroid, TouchableOpacity, KeyboardAvoidingView, Platform, } from 'react-native';
import { RoundedButton } from '../../../Presentation/components/RoundedButton';
import {StackNavigationProp} from '@react-navigation/stack'
import { RootStackParamList } from '../../../../App';
import useViewModel from './ViewModel';

const HomeScreen = () => {
    
    const{email, password, onChange} = useViewModel();
    const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();

    return (
    //Columna
    <KeyboardAvoidingView 
        style={styles.container}
         behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <Image
        source={require('../../../../assets/chef3.jpg')}
        style={styles.imageBackground}
        />

        <View style={styles.logoContainer}>
        <Image
            source={require('../../../../assets/green/forkgreen.png')}
            style={styles.logoImage}
        />
        <Text style={styles.logoText}>FOOD APP</Text>
        </View>

        <View style={ styles.form}>
        
            <Text style={styles.formText}>INGRESAR</Text>

            <View style={styles.formInput}>
                <Image
                    style={styles.formIcon}
                    source={require('../../../../assets/green/mensajegreen.png')}
                />
                <TextInput
                    style={styles.formTextInput}
                    placeholder='Correo electrónico'
                    keyboardType='email-address'
                    value={email}
                    onChangeText={text => onChange('email', text)}
                />
            </View>

            <View style={styles.formInput}>
                <Image
                    style={styles.formIcon}
                    source={require('../../../../assets/green/cerrar.png')}
                />
                <TextInput
                    style={styles.formTextInput}
                    placeholder='Contraseña'
                    keyboardType='default'  
                    secureTextEntry={true}
                    value={password}
                    onChangeText={text => onChange('password',text)}
                />
            </View>

            <View style={{marginTop: 30}}>
                <RoundedButton text= 'ENTRAR' onPress={ () => {
                    console.log('Email: ' + email);
                    console.log('Password: ' + password);
                    
                    
                } } />
            </View>

            <View style={styles.formRegister}>
                <Text>¿No tienes cuenta?</Text> 
                <TouchableOpacity onPress={ () => navigation.navigate('RegisterScreen')}>
                    <Text style={styles.formRegisterText}>Registrate</Text> 
                </TouchableOpacity>
            </View>
            
        </View>

    </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
container: {
    flex: 1,
    backgroundColor: 'black',
},
imageBackground: {
    width: '100%',
    height: '100%',
    opacity: 0.8,
    bottom: '30%'
},
form: {
    width: '100%',
    minHeight: '40%',
    backgroundColor: 'white',
    position: 'absolute',
    bottom: 0,
    borderTopLeftRadius: 35,
    borderTopRightRadius: 35,
    padding: 30
},
formText: {
    fontWeight: 'bold',
    fontSize: 16
},
formIcon:{
    width: 25,
    height:25,
    marginTop:5
},
formInput:{
    flexDirection: 'row',
    marginTop: 30
},
formTextInput:{
    flex:1,
    borderBottomWidth: 1,
    borderBottomColor: '#AAAAAA',
    marginLeft: 15
},
formRegister:{
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 25
},
formRegisterText:{
    fontStyle: 'italic',
    color: 'green',
    borderBottomWidth: 1,
    borderBottomColor: 'green',
    fontWeight: 'bold',
    marginLeft: 10
},
logoContainer:{
    position: 'absolute',
    alignSelf: 'center',
    top: '10%'
},
logoImage:{
    width: 180,
    height: 100
},
logoText:{
    color: 'white',
    textAlign: 'center',
    fontSize: 20,
    marginTop: 10,
    fontWeight: 'bold'
},

});


export default HomeScreen
