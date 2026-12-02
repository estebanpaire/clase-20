export default function ContactOptionWhatsapp(props) {
    return (
        <div>
            <img src={props.url_profile} alt="Profile" style={props.imageStyle} />
            <h2>{props.name}</h2>
            <span>Último mensaje: {props.last_message_content}</span>
            <span> - {props.last_message_time} hs</span>
            <br />            
            <span>{props.unread_messages} mensajes no leídos</span>
            <span>{props.is_pinned ? '📌' : ''}</span>         
            <br />   
            <br />  
        </div>
    );
}
