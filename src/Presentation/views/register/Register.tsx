import React from 'react'
import { StyleSheet, Image, View, Text, TextInput, ToastAndroid, TouchableOpacity, KeyboardAvoidingView, Platform, } from 'react-native';
import RoundedButton from '../../../Presentation/components/RoundedButton';



export const RegisterScreen = () => {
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
                source={require('../../../../assets/user_image.png')}
                style={styles.logoImage}
            />
            <Text style={styles.logoText}>SELECCIONA UNA IMAGEN</Text>
        </View>

        <View style={ styles.form}>
        
            <Text style={styles.formText}>REGISTRARSE</Text>

             <View style={styles.formInput}>
                <Image
                    style={styles.formIcon}
                    source={require('../../../../assets/green/perfil.png')}
                />
                <TextInput
                    style={styles.formTextInput}
                    placeholder='Nombres'
                    keyboardType='default'
                />
            </View>

             <View style={styles.formInput}>
                <Image
                    style={styles.formIcon}
                    source={require('../../../../assets/green/perfil1.png')}
                />
                <TextInput
                    style={styles.formTextInput}
                    placeholder='Apellidos'
                    keyboardType='default'
                />
            </View>

            <View style={styles.formInput}>
                <Image
                    style={styles.formIcon}
                    source={require('../../../../assets/green/mensajegreen.png')}
                />
                <TextInput
                    style={styles.formTextInput}
                    placeholder='Correo electrónico'
                    keyboardType='email-address'
                />
            </View>

             <View style={styles.formInput}>
                <Image
                    style={styles.formIcon}
                    source={require('../../../../assets/green/llamada.png')}
                />
                <TextInput
                    style={styles.formTextInput}
                    placeholder='Teléfono'
                    keyboardType='numeric'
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
                />
            </View>

             <View style={styles.formInput}>
                <Image
                    style={styles.formIcon}
                    source={require('../../../../assets/green/key.png')}
                />
                <TextInput
                    style={styles.formTextInput}
                    placeholder='Confirmar Contraseña'
                    keyboardType='default'  
                    secureTextEntry={true}
                />
            </View>

            <View style={{marginTop: 30}}>
                <RoundedButton text= 'CONFIRMAR' onPress={ () => ToastAndroid.show('HOLA!', ToastAndroid.SHORT)} />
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
    height: '78%',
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
    top: '2%',
    alignItems: 'center'
},
logoImage:{
    width: 100,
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
  
export default RegisterScreen
